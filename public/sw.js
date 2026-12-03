const BG_DB_NAME = 'ffbz_bg_db';
const BG_STORE_NAME = 'state';
const BG_RECORD_KEY = 'config';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    self.clients.claim().then(() => runBackgroundNotificationCheck().catch(() => {}))
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'FFBZ_SYNC_STATE' && data.payload) {
    event.waitUntil(writeBgState(data.payload).catch(() => {}));
  } else if (data.type === 'FFBZ_CHECK_NOW') {
    event.waitUntil(runBackgroundNotificationCheck().catch(() => {}));
  }
});

self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'ffbz-bg-sync') {
    event.waitUntil(runBackgroundNotificationCheck().catch(() => {}));
  }
});

self.addEventListener('sync', (event) => {
  if (event.tag === 'ffbz-bg-sync') {
    event.waitUntil(runBackgroundNotificationCheck().catch(() => {}));
  }
});

self.addEventListener('push', (event) => {
  let payload = {};
  try {
    payload = event.data ? event.data.json() : {};
  } catch (e) {
    payload = {
      notification: {
        title: 'FF BATTLE ZONE',
        body: event.data ? String(event.data.text() || '') : ''
      }
    };
  }
  const notif = payload.notification || {};
  const data = payload.data || {};
  const title = notif.title || data.title || 'FF BATTLE ZONE';
  const body = notif.body || data.body || 'New match or account update available!';
  const targetTab = data.targetTab || 'matches';
  const url = data.url || (payload.fcmOptions && payload.fcmOptions.link) || `/?tab=${encodeURIComponent(targetTab)}`;
  const tag = notif.tag || data.tag || `ffbz-fcm-${Date.now()}`;

  event.waitUntil(
    readBgState().then((bgState) => {
      if (bgState && bgState.alertsEnabled === false && data.force !== 'true') {
        return;
      }
      return self.registration.showNotification(title, {
        body,
        icon: notif.icon || '/assets/aistudio/image_c46b053b_705aef50.jpg',
        badge: '/assets/aistudio/image_c46b053b_705aef50.jpg',
        tag,
        renotify: true,
        data: { url, targetTab }
      });
    }).catch(() =>
      self.registration.showNotification(title, {
        body,
        icon: '/assets/aistudio/image_c46b053b_705aef50.jpg',
        badge: '/assets/aistudio/image_c46b053b_705aef50.jpg',
        tag,
        renotify: true,
        data: { url, targetTab }
      })
    )
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetTab = event.notification?.data?.targetTab || '';
  const targetUrl = event.notification?.data?.url || (targetTab ? `/?tab=${encodeURIComponent(targetTab)}` : '/');
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.postMessage({ type: 'FFBZ_OPEN_TAB', targetTab });
          client.focus();
          return;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});

function openBgDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(BG_DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(BG_STORE_NAME)) {
        db.createObjectStore(BG_STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function readBgState() {
  const db = await openBgDb();
  return new Promise((resolve) => {
    const tx = db.transaction(BG_STORE_NAME, 'readonly');
    const store = tx.objectStore(BG_STORE_NAME);
    const req = store.get(BG_RECORD_KEY);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => resolve(null);
  });
}

async function writeBgState(next) {
  const db = await openBgDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BG_STORE_NAME, 'readwrite');
    const store = tx.objectStore(BG_STORE_NAME);
    store.put(next, BG_RECORD_KEY);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function fromFirestoreValue(val) {
  if (!val || typeof val !== 'object') return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('timestampValue' in val) return Date.parse(val.timestampValue) || 0;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) return (val.arrayValue.values || []).map(fromFirestoreValue);
  if ('mapValue' in val) return parseFirestoreFields(val.mapValue.fields || {});
  return undefined;
}

function parseFirestoreFields(fields = {}) {
  const out = {};
  for (const [k, v] of Object.entries(fields)) {
    out[k] = fromFirestoreValue(v);
  }
  return out;
}

async function readFirebaseIdToken(apiKey) {
  return new Promise((resolve) => {
    const req = indexedDB.open('firebaseLocalStorageDb');
    req.onsuccess = async () => {
      try {
        const db = req.result;
        if (!db.objectStoreNames.contains('firebaseLocalStorage')) {
          resolve(null);
          return;
        }
        const tx = db.transaction('firebaseLocalStorage', 'readonly');
        const store = tx.objectStore('firebaseLocalStorage');
        const allReq = store.getAll();
        allReq.onsuccess = async () => {
          const items = allReq.result || [];
          const entry = items.find((item) => item?.value?.stsTokenManager);
          const tm = entry?.value?.stsTokenManager;
          if (!tm) {
            resolve(null);
            return;
          }
          const now = Date.now();
          if (tm.accessToken && Number(tm.expirationTime || 0) > now + 60000) {
            resolve(tm.accessToken);
            return;
          }
          if (tm.refreshToken && apiKey) {
            try {
              const resp = await fetch(
                `https://securetoken.googleapis.com/v1/token?key=${encodeURIComponent(apiKey)}`,
                {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                  body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(tm.refreshToken)}`
                }
              );
              if (resp.ok) {
                const json = await resp.json();
                resolve(json.id_token || null);
                return;
              }
            } catch (e) {}
          }
          resolve(tm.accessToken || null);
        };
        allReq.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    };
    req.onerror = () => resolve(null);
  });
}

async function fsRunQuery(baseUrl, idToken, structuredQuery) {
  const headers = { 'Content-Type': 'application/json' };
  if (idToken) headers['Authorization'] = `Bearer ${idToken}`;
  const resp = await fetch(`${baseUrl}:runQuery`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ structuredQuery })
  });
  if (!resp.ok) return [];
  const rows = await resp.json();
  if (!Array.isArray(rows)) return [];
  return rows
    .filter((r) => r && r.document)
    .map((r) => {
      const nameParts = String(r.document.name || '').split('/');
      return {
        id: nameParts[nameParts.length - 1] || '',
        ...parseFirestoreFields(r.document.fields || {})
      };
    });
}

async function fsGetDoc(baseUrl, path, idToken) {
  const headers = {};
  if (idToken) headers['Authorization'] = `Bearer ${idToken}`;
  const resp = await fetch(`${baseUrl}/${path}`, { headers });
  if (!resp.ok) return null;
  const docJson = await resp.json();
  if (!docJson || !docJson.fields) return null;
  return parseFirestoreFields(docJson.fields);
}

async function showSwNotification(title, body, tag, targetTab = 'matches') {
  if (!self.registration || typeof self.registration.showNotification !== 'function') return;
  try {
    await self.registration.showNotification(title, {
      body,
      icon: '/assets/aistudio/image_c46b053b_705aef50.jpg',
      badge: '/assets/aistudio/image_c46b053b_705aef50.jpg',
      tag,
      renotify: true,
      data: { url: `/?tab=${encodeURIComponent(targetTab)}`, targetTab }
    });
  } catch (e) {}
}

async function runBackgroundNotificationCheck() {
  const state = await readBgState();
  if (!state || state.alertsEnabled === false) return;

  // Avoid duplicate notifications if a visible window is already handling real-time listeners
  const activeClients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  if (activeClients.some((c) => c.visibilityState === 'visible')) return;

  const now = Date.now();
  const reminded = { ...(state.reminded || {}) };
  let dirty = false;

  // 1. Offline-capable local match reminders (5 min before & live start)
  const joins = Array.isArray(state.joins) ? state.joins : [];
  for (const j of joins) {
    if (!j || j.status !== 'joined') continue;
    const startMs = Number(j.matchTimestampMs || 0);
    if (!startMs) continue;
    const msLeft = startMs - now;

    if (msLeft > 0 && msLeft <= 300000) {
      const key = `${state.uid || 'u'}_${j.tournamentId}_${startMs}`;
      if (!reminded[key]) {
        reminded[key] = now;
        dirty = true;
        const minsLeft = Math.max(1, Math.ceil(msLeft / 60000));
        await showSwNotification(
          `FF BATTLE ZONE: Starts in ${minsLeft}m!`,
          `${j.tournamentName || 'Match'} (Slot #${j.slotNumber || 1}) — Check Room ID now.`,
          `ffbz-5min-${j.tournamentId}`,
          'matches'
        );
      }
    } else if (msLeft <= 0 && msLeft > -300000) {
      const startKey = `start_${state.uid || 'u'}_${j.tournamentId}_${startMs}`;
      if (!reminded[startKey]) {
        reminded[startKey] = now;
        dirty = true;
        await showSwNotification(
          'Tournament Starts Now!',
          `${j.tournamentName || 'Match'} (Slot #${j.slotNumber || 1}) is LIVE. Enter the match room immediately!`,
          `ffbz-start-${j.tournamentId}`,
          'matches'
        );
      }
    }
  }

  // 2. Firestore REST background check for Room IDs, Winners, Withdrawals, Deposits, Refunds & Referrals
  if (state.projectId && state.databaseId && state.uid) {
    const baseUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(state.projectId)}/databases/${encodeURIComponent(state.databaseId)}/documents`;
    const idToken = await readFirebaseIdToken(state.apiKey);

    if (idToken) {
      try {
        const userDoc = await fsGetDoc(baseUrl, `users/${encodeURIComponent(state.uid)}`, idToken);
        if (userDoc?.banned && !reminded[`banned_${state.uid}`]) {
          reminded[`banned_${state.uid}`] = now;
          dirty = true;
          await showSwNotification(
            'FF BATTLE ZONE: Account Banned',
            'Aapka account Admin ne ban kar diya hai. Deposit, Withdraw aur Match Join block hain.',
            `ffbz-account-banned-${state.uid}`,
            'profile'
          );
        }
      } catch (e) {}

      for (const j of joins) {
        if (!j || j.status !== 'joined' || !j.tournamentId) continue;
        try {
          const roomDoc = await fsGetDoc(
            baseUrl,
            `tournaments/${encodeURIComponent(j.tournamentId)}/private/room`,
            idToken
          );
          if (roomDoc?.roomId && roomDoc?.roomPassword) {
            const roomKey = `room_${state.uid}_${j.tournamentId}_${roomDoc.roomId}_${roomDoc.roomPassword}`;
            if (!reminded[roomKey]) {
              reminded[roomKey] = now;
              dirty = true;
              await showSwNotification(
                'Room ID & Password Live!',
                `${j.tournamentName || 'FF Tournament'} (Slot #${j.slotNumber || 1}) — Room ID: ${roomDoc.roomId} | Pass: ${roomDoc.roomPassword}`,
                `ffbz-room-${j.tournamentId}`,
                'matches'
              );
            }
          }
        } catch (e) {}
      }

      try {
        const wds = await fsRunQuery(baseUrl, idToken, {
          from: [{ collectionId: 'withdrawals' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'userId' },
              op: 'EQUAL',
              value: { stringValue: state.uid }
            }
          }
        });
        const knownWd = { ...(state.knownWdStatuses || {}) };
        for (const w of wds) {
          const prev = knownWd[w.id];
          if (prev !== w.status) {
            knownWd[w.id] = w.status;
            dirty = true;
            if (prev !== undefined && w.status === 'approved') {
              await showSwNotification(
                `Withdrawal Approved: ₹${Number(w.amount || 0)}`,
                `Your ₹${Number(w.amount || 0)} payout to ${w.upiId || 'your account'} has been approved!`,
                `ffbz-withdraw-${w.id}`,
                'wallet'
              );
            } else if (prev !== undefined && w.status === 'rejected') {
              await showSwNotification(
                `Withdrawal Rejected: ₹${Number(w.amount || 0)}`,
                `Withdrawal ₹${Number(w.amount || 0)} rejected & refunded to your wallet.`,
                `ffbz-withdraw-rej-${w.id}`,
                'wallet'
              );
            }
          }
        }
        state.knownWdStatuses = knownWd;
      } catch (e) {}

      try {
        const deps = await fsRunQuery(baseUrl, idToken, {
          from: [{ collectionId: 'deposit_requests' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'userId' },
              op: 'EQUAL',
              value: { stringValue: state.uid }
            }
          }
        });
        const knownDep = { ...(state.knownDepStatuses || {}) };
        for (const dep of deps) {
          const prev = knownDep[dep.id];
          if (prev !== dep.status) {
            knownDep[dep.id] = dep.status;
            dirty = true;
            if (prev !== undefined && dep.status === 'approved') {
              await showSwNotification(
                `Deposit Approved: +₹${Number(dep.amount || 0)}`,
                `₹${Number(dep.amount || 0)} aapke wallet me add ho gaya hai!`,
                `ffbz-dep-${dep.id}`,
                'wallet'
              );
            } else if (prev !== undefined && dep.status === 'rejected') {
              await showSwNotification(
                `Deposit Rejected: ₹${Number(dep.amount || 0)}`,
                dep.adminNote ? `Reason: ${dep.adminNote}` : 'Aapki deposit request reject ho gayi hai.',
                `ffbz-dep-rej-${dep.id}`,
                'wallet'
              );
            }
          }
        }
        state.knownDepStatuses = knownDep;
      } catch (e) {}

      try {
        const txs = await fsRunQuery(baseUrl, idToken, {
          from: [{ collectionId: 'transactions' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'userId' },
              op: 'EQUAL',
              value: { stringValue: state.uid }
            }
          }
        });
        const knownTx = new Set(state.knownTxIds || []);
        if (knownTx.size > 0) {
          for (const tx of txs) {
            if (!knownTx.has(tx.id)) {
              knownTx.add(tx.id);
              dirty = true;
              if (tx.category === 'bonus' && tx.status === 'completed' && String(tx.referenceId || '').startsWith('REF-BONUS-')) {
                await showSwNotification(
                  `Refer Bonus ₹${Number(tx.amount || 3)} Received`,
                  `Aapke referred dost ke pehle deposit par ₹${Number(tx.amount || 3)} Bonus Wallet me add ho gaya hai!`,
                  `ffbz-ref-bonus-${tx.id}`,
                  'wallet'
                );
              } else if (tx.category === 'refund' && tx.status === 'completed' && String(tx.title || '').toLowerCase().includes('cancelled')) {
                await showSwNotification(
                  `Match Refund: ₹${Number(tx.amount || 0)} Credited`,
                  `Cancelled match ki entry fee ₹${Number(tx.amount || 0)} aapke wallet me refund kar di gayi hai.`,
                  `ffbz-refund-${tx.id}`,
                  'wallet'
                );
              }
            }
          }
          state.knownTxIds = Array.from(knownTx).slice(-200);
        }
      } catch (e) {}

      try {
        const results = await fsRunQuery(baseUrl, idToken, {
          from: [{ collectionId: 'results' }],
          limit: 20
        });
        const knownRes = new Set(state.knownResultKeys || []);
        if (knownRes.size > 0) {
          for (const r of results) {
            const key = `${r.id}_${r.publishedAt || 0}`;
            if (!knownRes.has(key)) {
              knownRes.add(key);
              dirty = true;
              const isMe = r.winnerUserId === state.uid;
              const bonus = Number(r.winnerBonus || 0);
              await showSwNotification(
                isMe ? `Winner Announced: You won ₹${bonus}!` : `Winner Announced: ${r.tournamentName || 'Match'}`,
                isMe
                  ? `BOOYAH! ₹${bonus} winning prize credited for ${r.tournamentName || 'Tournament'}.`
                  : `${r.winnerName || 'Champion'} won ${r.tournamentName || 'Tournament'}! Tap to view results.`,
                `ffbz-result-${r.id}`,
                isMe ? 'wallet' : 'home'
              );
            }
          }
          state.knownResultKeys = Array.from(knownRes).slice(-100);
        }
      } catch (e) {}
    }
  }

  if (dirty) {
    state.reminded = reminded;
    await writeBgState(state);
  }
}
