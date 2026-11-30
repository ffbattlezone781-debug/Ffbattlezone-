import{A as e,C as t,D as n,E as r,F as i,M as a,O as o,T as s,_ as c,a as l,b as u,c as d,d as f,h as p,i as m,j as h,k as g,l as _,m as v,n as y,o as b,p as x,s as S,t as C,u as w,v as ee,w as T,x as te,y as E}from"./firebase-applet-config-ATVq0-Ki.js";var D=i(C),O=ee(D,{experimentalForceLongPolling:!0,experimentalLongPollingOptions:{timeoutSeconds:20}},C.firestoreDatabaseId),k=T(D),A={CREATE:`create`,UPDATE:`update`,DELETE:`delete`,LIST:`list`,GET:`get`,WRITE:`write`};function j(e,t,n){let r={error:e instanceof Error?e.message:String(e),authInfo:{userId:k.currentUser?.uid,email:k.currentUser?.email,emailVerified:k.currentUser?.emailVerified,isAnonymous:k.currentUser?.isAnonymous,tenantId:k.currentUser?.tenantId,providerInfo:k.currentUser?.providerData?.map(e=>({providerId:e.providerId,email:e.email}))||[]},operationType:t,path:n};return console.error(`Firestore Error:`,JSON.stringify(r)),r}async function ne(e=!1){try{await l(c(O,`test`,`connection`))}catch(t){if(t instanceof Error&&t.message.includes(`the client is offline`)){if(!e){setTimeout(()=>ne(!0),1500);return}console.error(`Please check your Firebase configuration.`),q(`Firestore offline: check internet connection`)}}}ne();var M={depositUpiId:`ffbattlezone@okaxis`,depositPayeeName:`FF BATTLE ZONE ARENA`,depositQrImage:``,depositNote:`Pay via PhonePe only (QR / UPI), then submit your 12-digit UTR & payment screenshot for Admin approval.`,minDeposit:30,maxDeposit:1e4,minWithdraw:50,maxWithdraw:5e3,withdrawMethods:`PhonePe`,withdrawTime:`15-30 Mins (0% Fee)`,withdrawNote:`Only Winning Coins can be withdrawn. Deposited coins are for tournament entry only.`},N={user:null,profile:null,tournaments:[],usingFallback:!1,joins:[],transactions:[],withdrawals:[],depositRequests:[],pendingDepositScreenshot:``,paymentSettings:{...M},roomsByTournament:{},activeTab:`home`,activeFilter:`ALL`,contestStatusTab:`ALL`,feeFilter:`ALL`,matchesFilter:`ALL`,matchesModeFilter:`ALL`,walletFilter:`ALL`,currentSlide:0},re=null,ie=null,ae=null,oe=null,se=null,ce=null,P=new Map,le=!1,ue=new Map,de=!1,fe=new Set,pe=!1,me=!1,he=!1,ge=!1,_e=!1,ve=!1,ye=!1,be=!1,xe=!1;function F(e,t){let n=typeof e==`string`?document.getElementById(e):e;n&&n.classList.toggle(`is-skel`,!!t)}function Se(){return!he||!!N.user&&!ge}function Ce(e=4){return Array.from({length:e}).map(()=>`
        <article class="skel-match-card" aria-hidden="true">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
            <div style="flex:1; display:flex; flex-direction:column; gap:7px;">
              <div class="skel skel-title"></div>
              <div class="skel skel-sm"></div>
            </div>
            <div class="skel skel-pill"></div>
          </div>
          <div class="skel-stats-3">
            <div style="display:flex;flex-direction:column;gap:5px;align-items:center;"><div class="skel skel-sm" style="width:60%;"></div><div class="skel skel-line" style="width:72%;"></div></div>
            <div style="display:flex;flex-direction:column;gap:5px;align-items:center;"><div class="skel skel-sm" style="width:60%;"></div><div class="skel skel-line" style="width:72%;"></div></div>
            <div style="display:flex;flex-direction:column;gap:5px;align-items:center;"><div class="skel skel-sm" style="width:60%;"></div><div class="skel skel-line" style="width:72%;"></div></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            <div style="display:flex;justify-content:space-between;"><div class="skel skel-sm" style="width:36%;"></div><div class="skel skel-sm" style="width:24%;"></div></div>
            <div class="skel" style="height:8px;width:100%;border-radius:999px;"></div>
          </div>
          <div class="skel skel-btn"></div>
        </article>
      `).join(``)}function we(e=3){return Array.from({length:e}).map(()=>`
        <article class="skel-match-card" aria-hidden="true">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
            <div style="flex:1; display:flex; flex-direction:column; gap:7px;">
              <div class="skel skel-title"></div>
              <div class="skel skel-sm" style="width:65%;"></div>
            </div>
            <div class="skel skel-pill" style="width:72px;"></div>
          </div>
          <div style="padding:12px; border-radius:12px; background:#F8FAFC; border:1px solid #E5E7EB; display:flex; flex-direction:column; gap:10px;">
            <div style="display:flex; justify-content:space-between;"><div class="skel skel-sm" style="width:42%;"></div><div class="skel skel-sm" style="width:28%;"></div></div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
              <div class="skel" style="height:44px;"></div>
              <div class="skel" style="height:44px;"></div>
            </div>
          </div>
        </article>
      `).join(``)}function Te(e=4){return Array.from({length:e}).map(()=>`
        <article class="skel-tx-card" aria-hidden="true">
          <div class="skel-tx-date"><div class="skel skel-sm" style="width:38%;"></div></div>
          <div class="skel-tx-body">
            <div style="display:flex; align-items:center; gap:10px; flex:1; min-width:0;">
              <div class="skel skel-circle"></div>
              <div style="flex:1; display:flex; flex-direction:column; gap:6px;">
                <div class="skel skel-line" style="width:64%;"></div>
                <div class="skel skel-sm" style="width:44%;"></div>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
              <div class="skel skel-line" style="width:54px; height:17px;"></div>
              <div class="skel skel-sm" style="width:64px;"></div>
            </div>
          </div>
        </article>
      `).join(``)}function Ee(e=5){return Array.from({length:e}).map(()=>`
        <div class="leaderboard-row" aria-hidden="true">
          <div style="display:flex; align-items:center; gap:10px; flex:1;">
            <div class="skel" style="width:28px; height:20px;"></div>
            <div style="flex:1; display:flex; flex-direction:column; gap:5px;">
              <div class="skel skel-line" style="width:52%;"></div>
              <div class="skel skel-sm" style="width:36%;"></div>
            </div>
          </div>
          <div style="display:flex; flex-direction:column; align-items:flex-end; gap:5px;">
            <div class="skel skel-line" style="width:58px;"></div>
            <div class="skel skel-sm" style="width:40px;"></div>
          </div>
        </div>
      `).join(``)}function De(e=2){return Array.from({length:e}).map(()=>`
        <div style="background:#F8FAFC; border:1px solid #E5E7EB; border-radius:12px; padding:12px; margin-bottom:12px;" aria-hidden="true">
          <div class="skel skel-title" style="width:58%; margin-bottom:8px;"></div>
          <div class="skel skel-sm" style="width:46%; margin-bottom:10px;"></div>
          <div class="skel" style="width:100%; height:130px; border-radius:8px; margin-bottom:10px;"></div>
          <div style="display:flex; flex-direction:column; gap:7px;">
            <div class="skel skel-line"></div>
            <div class="skel skel-line"></div>
          </div>
        </div>
      `).join(``)}function Oe(e=5){return Array.from({length:e}).map(()=>`
        <div class="joined-player-row" aria-hidden="true">
          <div style="display:flex; align-items:center; gap:10px; flex:1;">
            <div class="skel" style="width:26px; height:18px;"></div>
            <div style="flex:1; display:flex; flex-direction:column; gap:5px;">
              <div class="skel skel-line" style="width:54%;"></div>
              <div class="skel skel-sm" style="width:38%;"></div>
            </div>
          </div>
          <div class="skel" style="width:50px; height:16px;"></div>
        </div>
      `).join(``)}function ke(e){return`
        <div class="slot-screen-header">
          <button type="button" class="slot-screen-back" aria-label="Back" onclick="closeModal()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </button>
          <h3 class="slot-screen-title">Choose your match slot</h3>
        </div>
        <p class="deposit-sheet-subtitle" style="margin-bottom:12px;">${e?U(e.name):`Loading Match`}</p>
        <div class="skel-slot-grid" aria-hidden="true">
          ${Array.from({length:12}).map(()=>`<div class="skel skel-slot-cell"></div>`).join(``)}
        </div>
        <div class="skel skel-line" style="height:40px; border-radius:12px; margin-bottom:12px;"></div>
        <div class="skel skel-btn"></div>
      `}function Ae(e=document){e.querySelectorAll(`.mode-game-art-wrap, .simple-banner-box`).forEach(e=>{let t=e.querySelector(`img`);if(!t)return;if(t.complete&&t.naturalWidth>0){e.classList.remove(`is-img-loading`);return}e.classList.add(`is-img-loading`);let n=()=>e.classList.remove(`is-img-loading`);t.addEventListener(`load`,n,{once:!0}),t.addEventListener(`error`,n,{once:!0})})}var je=new Map,Me=!1,Ne=!1,Pe=0,Fe=!1,Ie=new Set,Le=null,Re=null,ze=null,Be=0;function Ve(e){let t=String(e||``).trim();return t&&/^(https?:\/\/|\/|#)/i.test(t)?t:``}function He(e){let t=String(e.background_image||e.banner_image||``).trim(),n=String(e.small_text||``).trim(),r=String(e.big_text||``).trim(),i=String(e.description_text||``).trim(),a=Ve(e.banner_link),o=/^https?:\/\//i.test(a),s=`
        <div class="simple-banner-box is-img-loading">
          <img class="simple-banner-bg" src="${U(t)}" alt="${U(r||`Banner`)}" referrerpolicy="no-referrer" />
          <div class="simple-banner-scrim" aria-hidden="true"></div>
          <div class="simple-banner-content">
            ${n?`<span class="simple-banner-badge">${U(n)}</span>`:``}
            ${r?`<div class="simple-banner-big">${U(r)}</div>`:``}
            ${i?`<p class="simple-banner-desc">${U(i)}</p>`:``}
          </div>
        </div>
      `;return a?`<a class="simple-banner-link" href="${U(a)}"${o?` target="_blank" rel="noopener noreferrer"`:``}>${s}</a>`:`<a class="simple-banner-link" style="cursor:default;">${s}</a>`}function Ue(e){let t=document.getElementById(`home-banner-section`),n=document.getElementById(`home-banner-container`);clearInterval(ze),t&&n&&(xe?!e||e.length===0?(Be=0,n.innerHTML=``,t.style.display=`none`):(t.style.display=`block`,Be=e.length,N.currentSlide=0,e.length===1?(n.innerHTML=`<div class="simple-banner-card">${He(e[0])}</div>`,Ae(n)):(n.innerHTML=`
        <div class="simple-banner-card">
          <div class="simple-banner-viewport">
            <div class="simple-banner-track" id="simple-banner-track">
              ${e.map(e=>`<div class="simple-banner-slide">${He(e)}</div>`).join(``)}
            </div>
          </div>
        </div>
        <div class="simple-banner-dots">
          ${e.map((e,t)=>`<button type="button" class="simple-banner-dot ${t===0?`active`:``}" aria-label="Banner ${t+1}" onclick="goToBannerSlide(${t})"><span class="simple-banner-dot-bar"></span></button>`).join(``)}
        </div>
      `,Ae(n),We())):(t.style.display=`block`,n.innerHTML=`<div class="skel skel-banner-card" aria-hidden="true"></div>`))}window.goToBannerSlide=function(e){if(Be<=1)return;let t=document.getElementById(`simple-banner-track`),n=document.querySelectorAll(`.simple-banner-dot`);t&&(N.currentSlide=(e+Be)%Be,t.style.transform=`translateX(-${N.currentSlide*100}%)`,n.forEach((e,t)=>e.classList.toggle(`active`,t===N.currentSlide)),We())};function We(){clearInterval(ze),Be>1&&(ze=setInterval(()=>goToBannerSlide(N.currentSlide+1),3500))}window.openMatchesFilter=function(e=`ALL`){let t=document.querySelector(`.filter-btn[data-filter="${e}"]`);filterTournaments(e,t),switchTab(`filter`)},window.scrollToTournaments=function(){switchTab(`filter`)};function I(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${a(n)}:${a(r)}:${a(i)}`:`${a(r)}:${a(i)}`}var Ge=null,Ke=0;function qe(e){cancelAnimationFrame(Ge);let t=Ke,n=e-t,r=performance.now(),i=document.getElementById(`header-wallet-balance`),a=document.getElementById(`wallet-page-balance`);function o(s){let c=Math.min((s-r)/500,1),l=1-(1-c)**3;Ke=Math.round(t+n*l),i.textContent=`₹${Ke}`,a&&(a.textContent=`₹${Ke}`),c<1?Ge=requestAnimationFrame(o):(Ke=e,i.textContent=`₹${e}`,a&&(a.textContent=`₹${e}`))}Ge=requestAnimationFrame(o)}var Je=!1;function Ye(e){return e.replace(/[^0-9]/g,``)}function Xe(e){let t=Ye(String(e||``));return t.length===10?{key:`91`+t,formatted:`+91`+t}:{key:t,formatted:t?`+`+t:``}}function Ze(e){return btoa(String.fromCharCode(...new Uint8Array(e)))}function Qe(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n}async function $e(e,t){let n=new TextEncoder,r=await crypto.subtle.importKey(`raw`,n.encode(t),`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,salt:n.encode(`ffbattlezone:`+e),iterations:1e5,hash:`SHA-256`},r,{name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`])}async function et(e,t,n){let r=await $e(t,n),i=crypto.getRandomValues(new Uint8Array(12)),a=new TextEncoder;return{cipher:Ze(await crypto.subtle.encrypt({name:`AES-GCM`,iv:i},r,a.encode(e))),iv:Ze(i)}}async function tt(e,t,n,r){try{let i=await $e(n,r),a=await crypto.subtle.decrypt({name:`AES-GCM`,iv:Qe(t)},i,Qe(e));return new TextDecoder().decode(a)}catch{return null}}async function nt(e,t){let n=(String(e||``).toUpperCase().replace(/[^A-Z0-9]/g,``)+`FFBZ`).slice(0,4);for(let e=0;e<6;e++){let r=``;if(e===0&&t){let e=Array.from(t).reduce((e,t)=>(e*33+t.charCodeAt(0))%9e3,1e3);r=String(e).padStart(4,`0`)}else for(let e=0;e<4;e++)r+=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`[Math.floor(Math.random()*32)];let i=(n+r).slice(0,10);try{if(!(await m(c(O,`refer_codes`,i))).exists())return i}catch{return i}}return(n+Math.abs(Array.from(t||String(Date.now())).reduce((e,t)=>e*31+t.charCodeAt(0)|0,7)).toString(36).toUpperCase().replace(/[^A-Z0-9]/g,``).padEnd(4,`9`).slice(0,4)).slice(0,10)}async function rt(e){let t=c(O,`users`,e.uid),n;try{n=await m(t)}catch(t){j(t,A.GET,`users/${e.uid}`);return}let r=e.phoneNumber||``,i=Ye(r);if(i.length>=8){let t=c(O,`phone_registry`,i);try{let n=await m(t);if(n.exists()&&n.data().uid!==e.uid){await h(k),q(`This mobile number is already linked to another account (One Mobile = One Account).`);return}n.exists()||await f(t,{uid:e.uid,phone:r.slice(0,20),createdAt:E()})}catch(e){j(e,A.WRITE,`phone_registry/${i}`)}}if(n.exists()){let r=n.data();if(!r.referCode){let n=(r.name||e.displayName||`PLAYER`).slice(0,24),i=await nt(n,e.uid),a=v(O);a.update(t,{referCode:i,updatedAt:E()}),a.set(c(O,`refer_codes`,i),{code:i,uid:e.uid,name:n,createdAt:E()}),await a.commit().catch(()=>{})}}else{let n=(e.displayName||`PRO PLAYER`).replace(/[^a-zA-Z0-9 _-]/g,``).trim(),i=(n.length>=2?n:`PRO PLAYER`).slice(0,24).toUpperCase(),a=String(1e8+e.uid.charCodeAt(0)*123456%899999999),o=await nt(i,e.uid),s={uid:e.uid,name:i,ffUid:a,walletBalance:5,winningBalance:0,bonusBalance:5,totalWinnings:0,totalAdded:0,referCode:o,referralBonusEarned:0,referralCount:0,rank:`DIAMOND`,matches:0,wins:0,kills:0,banned:!1,createdAt:E(),updatedAt:E()};r&&(s.phone=r.slice(0,20)),e.email&&(s.email=e.email.slice(0,120));let l=v(O);l.set(t,s),l.set(c(O,`leaderboard`,e.uid),{uid:e.uid,name:i,ffUid:a,rank:`DIAMOND`,matches:0,wins:0,kills:0,totalWinnings:0,updatedAt:E()}),l.set(c(O,`refer_codes`,o),{code:o,uid:e.uid,name:i,createdAt:E()}),l.set(c(p(O,`transactions`)),{userId:e.uid,title:`Signup Bonus ₹5 Received`,type:`credit`,category:`bonus`,amount:5,status:`completed`,referenceId:`SIGNUP-BONUS-${e.uid.slice(0,24)}`,createdAt:E()});try{await l.commit(),q(`Welcome! ₹5 Signup Bonus aapke Bonus Wallet me add ho gaya.`)}catch(t){j(t,A.WRITE,`users/${e.uid}`),q(`Profile initialization failed. Check permissions.`)}}}function it(){re&&=(re(),null),ie&&=(ie(),null),ae&&=(ae(),null),oe&&=(oe(),null),se&&=(se(),null),ce&&=(ce(),null);for(let e of P.values())e();P.clear(),ge=!1,_e=!1,ve=!1,ye=!1,be=!1,le=!1,ue.clear(),de=!1,fe.clear(),Fe=!1,Ie.clear(),Me=!1,Ne=!1,Pe=0,at.clear()}var at=new Set;async function ot(){if(!N.user||!me||N.joins.length===0)return;let e=N.user.uid,t=new Map(N.tournaments.map(e=>[e.id,e]));for(let n of N.joins){if(n.status!==`joined`)continue;let r=t.get(n.tournamentId);if(r&&r.status===`cancelled`&&!at.has(n.id)){at.add(n.id);try{let t=B(Number(n.entryPaid||0)),i=c(O,`joins`,n.id),a=v(O);if(a.update(i,{status:`refunded`}),t>0){let i=c(O,`transactions`,`REFUND_${r.id}_${e}`);if(!(await l(i).catch(()=>m(i))).exists()){let o=c(O,`users`,e),s=await l(o).catch(()=>m(o));if(s.exists()){let e=Number(s.data().walletBalance||0);a.update(o,{walletBalance:B(e+t),lastRefundJoinId:n.id,updatedAt:E()})}a.set(i,{userId:e,title:`Refund: ${String(r.name||`Match`).slice(0,50)} Cancelled`.slice(0,80),type:`credit`,category:`refund`,amount:t,status:`completed`,referenceId:r.id,createdAt:E()})}}await a.commit()}catch(e){console.warn(`Auto refund check skipped/deferred:`,e?.message||e)}finally{at.delete(n.id)}}}}function st(e){try{let t=localStorage.getItem(`ffbz_seen_ref_bonuses_${e}`);if(!t)return new Set;let n=JSON.parse(t);return new Set(Array.isArray(n)?n:[])}catch{return new Set}}function ct(e,t){try{let n=st(e);n.add(t),localStorage.setItem(`ffbz_seen_ref_bonuses_${e}`,JSON.stringify(Array.from(n).slice(-50)))}catch{}}function lt(e){it(),ge=!1,_e=!1,ve=!1,ye=!1,be=!1,Pt(),W(),G(),H(),L(),re=d(c(O,`users`,e),e=>{if(ge=!0,e.exists()){N.profile=e.data();let t=!!N.profile.banned;qe(N.profile.walletBalance||0),Pt(),W(),Me?(!Ne&&t?$(!0):Ne&&!t&&document.getElementById(`push-alert-banner`)?.classList.contains(`ban-alert`)&&dismissPushAlert(),Ne=t):(Me=!0,Ne=t,t&&$(!0))}else Pt(),W()},t=>{ge=!0,Pt(),W(),j(t,A.GET,`users/${e}`)});let t=w(p(O,`joins`),x(`userId`,`==`,e));ie=d(t,e=>{_e=!0,N.joins=e.docs.map(e=>({id:e.id,...e.data()})).sort((e,t)=>(t.matchTimestampMs||0)-(e.matchTimestampMs||0)),z(),H(),xt(),yn(Date.now()),ot()},e=>{_e=!0,H(),L(),j(e,A.LIST,`joins`)});let n=w(p(O,`transactions`),x(`userId`,`==`,e));ae=d(n,t=>{ve=!0;let n=t.docs.map(e=>({id:e.id,...e.data()})).sort((e,t)=>(t.createdAt?.toMillis?.()||0)-(e.createdAt?.toMillis?.()||0)),r=st(e);Fe?n.forEach(t=>{Ie.has(t.id)||(Ie.add(t.id),t.category===`bonus`&&t.status===`completed`&&String(t.referenceId||``).startsWith(`REF-BONUS-`)&&!r.has(t.id)?(ct(e,t.id),r.add(t.id),gn(t)):t.category===`refund`&&t.status===`completed`&&String(t.title||``).toLowerCase().includes(`cancelled`)&&_n(t))}):(Fe=!0,n.forEach(t=>{Ie.add(t.id),t.category===`bonus`&&t.status===`completed`&&String(t.referenceId||``).startsWith(`REF-BONUS-`)&&!r.has(t.id)&&(ct(e,t.id),r.add(t.id),gn(t))})),N.transactions=n,G()},e=>{ve=!0,G(),j(e,A.LIST,`transactions`)});let r=w(p(O,`withdrawals`),x(`userId`,`==`,e));oe=d(r,e=>{ye=!0;let t=e.docs.map(e=>({id:e.id,...e.data()})).sort((e,t)=>(t.createdAt?.toMillis?.()||0)-(e.createdAt?.toMillis?.()||0));le?t.forEach(e=>{ue.get(e.id)!==e.status&&(ue.set(e.id,e.status),e.status===`approved`?vn(e):e.status===`rejected`&&q(`Withdrawal ₹${e.amount} rejected & refunded to wallet.`))}):(t.forEach(e=>ue.set(e.id,e.status)),le=!0),N.withdrawals=t,G(),W()},e=>{ye=!0,G(),j(e,A.LIST,`withdrawals`)});let i=w(p(O,`deposit_requests`),x(`userId`,`==`,e));se=d(i,e=>{be=!0,N.depositRequests=e.docs.map(e=>({id:e.id,...e.data()})).sort((e,t)=>(t.createdAt?.toMillis?.()||0)-(e.createdAt?.toMillis?.()||0)),G()},e=>{be=!0,G(),j(e,A.LIST,`deposit_requests`)}),ce=d(p(O,`results`),e=>{de?e.docChanges().forEach(e=>{if(e.type===`added`||e.type===`modified`){let t={id:e.doc.id,...e.doc.data()},n=t.publishedAt?.toMillis?.()||0,r=`${t.id}_${n}`;fe.has(r)||(fe.add(r),hn(t))}}):(e.docs.forEach(e=>{let t=e.data().publishedAt?.toMillis?.()||0;fe.add(`${e.id}_${t}`)}),de=!0)},e=>j(e,A.LIST,`results`))}s(k,async e=>{he=!0,N.user=e;let t=document.getElementById(`header-auth-btn`),n=document.getElementById(`profile-auth-action-text`);if(F(t,!1),e){if(t.textContent=`Account`,n.textContent=`Sign Out`,Je)return;await rt(e),lt(e.uid),L()}else t.textContent=`Login`,n.textContent=`Sign In / Register`,it(),F(`header-wallet-balance`,!1),N.profile=null,N.joins=[],N.transactions=[],N.withdrawals=[],N.depositRequests=[],N.roomsByTournament={},qe(0),Pt(),W(),G(),H(),L(),z()}),d(c(O,`settings`,`payment`),e=>{N.paymentSettings=e.exists()?{...M,...e.data()}:{...M},W()},e=>{j(e,A.GET,`settings/payment`),N.paymentSettings={...M},W()}),d(c(O,`settings`,`banner_notice`),e=>{let t=document.getElementById(`home-notice-bar`),n=document.getElementById(`home-notice-text`);if(F(n,!1),!e.exists())return;let r=e.data()||{};t&&(t.style.display=r.noticeEnabled===!1?`none`:``),n&&typeof r.noticeText==`string`&&r.noticeText.trim()&&(n.textContent=r.noticeText.trim())},e=>{F(`home-notice-text`,!1),j(e,A.GET,`settings/banner_notice`)}),d(w(p(O,`banners`),x(`is_active`,`==`,!0)),e=>{xe=!0,Ue(e.docs.map(e=>({...e.data()||{},id:e.id})).filter(e=>{let t=String(e.background_image||e.banner_image||``).trim();return e.is_active===!0&&!!t}).sort((e,t)=>(t.createdAt?.toMillis?.()??0)-(e.createdAt?.toMillis?.()??0)))},e=>{xe=!0,Ue([]),j(e,A.LIST,`banners`)}),d(p(O,`tournaments`),e=>{if(N.usingFallback=!1,e.empty)N.tournaments=[];else{let t=e.docs.map(e=>({id:e.id,...e.data(),isFallback:!1})).sort((e,t)=>(e.matchTimestampMs||0)-(t.matchTimestampMs||0));pe?t.forEach(e=>{if(je.get(e.id)!==e.status&&(je.set(e.id,e.status),e.status===`live`&&N.user)){let t=N.joins.find(t=>t.tournamentId===e.id&&t.status===`joined`);if(t){let n=`start_${N.user.uid}_${e.id}_${t.matchTimestampMs||``}`;un(n)||(ln(n),mn(t))}}}):(t.forEach(e=>je.set(e.id,e.status)),pe=!0),N.tournaments=t}me=!0,z(!0),H(),L(),xt(),ot()},e=>{j(e,A.LIST,`tournaments`),N.usingFallback=!1,N.tournaments=[],me=!0,z(!0),H(),L()});var ut=9e5;function dt(e,t,n=Date.now()){if(!e||e.status!==`joined`)return!1;let r=t.get(e.tournamentId);if(me&&!r||r&&(r.status===`completed`||r.status===`cancelled`))return!1;let i=Number(r&&r.matchTimestampMs||e.matchTimestampMs||0);return!(i>0&&n>=i+ut)}function L(e=Date.now()){let t=document.getElementById(`contest-count-upcoming`),n=document.getElementById(`contest-count-ongoing`),r=document.getElementById(`contest-count-completed`),i=!he||!me||!!N.user&&!_e;if(F(t,i),F(n,i),F(r,i),i)return;let a=new Map(N.tournaments.map(e=>[e.id,e])),o=0,s=0,c=0;for(let t of N.joins){let n=a.get(t.tournamentId);if(n){if(t.status===`settled`||n.status===`completed`)c++;else if(t.status===`joined`){let r=Number(n.matchTimestampMs||t.matchTimestampMs||0);if(r>0&&e>=r+ut)continue;n.status===`live`?s++:n.status!==`cancelled`&&o++}}}t&&(t.textContent=`${o}`),n&&(n.textContent=`${s}`),r&&(r.textContent=`${c}`)}window.selectModeCard=function(e,t){document.querySelectorAll(`.mode-game-card`).forEach(e=>e.classList.remove(`active`)),t&&t.classList.add(`active`);let n=document.querySelector(`.filter-btn[data-filter="${e}"]`);filterTournaments(e,n),switchTab(`filter`)},window.setContestStatusTab=function(e,t){N.contestStatusTab=e,document.querySelectorAll(`.contest-tab-btn`).forEach(t=>{t.classList.toggle(`active`,t.dataset.statusTab===e)}),t&&t.classList.add(`active`),z()},window.setFeeFilter=function(e,t){N.feeFilter=e,document.querySelectorAll(`.fee-filter-btn`).forEach(t=>{t.classList.toggle(`active`,t.dataset.feefilter===e)}),t&&t.classList.add(`active`),z()},window.resetTournamentFilters=function(){N.activeFilter=`ALL`,N.contestStatusTab=`ALL`,N.feeFilter=`ALL`,document.querySelectorAll(`.filter-btn[data-filter]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.filter===`ALL`)}),document.querySelectorAll(`.mode-game-card[data-mode-card]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.modeCard===`ALL`)}),document.querySelectorAll(`.contest-tab-btn`).forEach(e=>{e.classList.toggle(`active`,e.dataset.statusTab===`ALL`)}),document.querySelectorAll(`.fee-filter-btn`).forEach(e=>{e.classList.toggle(`active`,e.dataset.feefilter===`ALL`)}),z()},window.openContestStatus=function(e){e===`settled`?openResultsModal():(N.matchesFilter=e,document.querySelectorAll(`.matches-filter-btn`).forEach(t=>{t.classList.toggle(`active`,t.dataset.mfilter===e)}),switchTab(`matches`),H())},window.setMatchesFilter=function(e,t){N.matchesFilter=e,document.querySelectorAll(`.matches-filter-btn`).forEach(e=>e.classList.remove(`active`)),t&&t.classList.add(`active`),H()},window.setMyMatchesModeFilter=function(e,t){N.matchesModeFilter=e,document.querySelectorAll(`.matches-mode-btn`).forEach(e=>e.classList.remove(`active`)),t&&t.classList.add(`active`),H()},window.resetMyMatchesFilters=function(){N.matchesFilter=`ALL`,N.matchesModeFilter=`ALL`,document.querySelectorAll(`.matches-filter-btn`).forEach(e=>{e.classList.toggle(`active`,e.dataset.mfilter===`ALL`)}),document.querySelectorAll(`.matches-mode-btn`).forEach(e=>{e.classList.toggle(`active`,e.dataset.mmode===`ALL`)}),H()};var ft={"CS 1VS1":`CS LOBBY`,"LW 1VS1":`LW LOBBY`,"LOSS TO WIN":`SNIPER LOBBY`,"CS 2VS2":`CS ONE TAP`,"LW 2VS2":`LW ONE TAP`,"1VS1 HEAD":`FREE`};function R(e){let t=String(e||``).trim().toUpperCase();return ft[t]||t}window.filterTournaments=function(e,t){let n=e===`ALL`?`ALL`:R(e);N.activeFilter=n,N.contestStatusTab=`ALL`,N.feeFilter=`ALL`;let r=document.getElementById(`lobby-view-title`);r&&(r.textContent={ALL:`ALL MATCHES`,"FULL MAP":`FULL MAP LOBBY`,"CS LOBBY":`CS LOBBY`,"LW LOBBY":`LW LOBBY`,"SNIPER LOBBY":`SNIPER LOBBY`,"CS ONE TAP":`CS ONE TAP LOBBY`,"LW ONE TAP":`LW ONE TAP LOBBY`,FREE:`FREE LOBBY`,"1VS1 HIGH":`1VS1 HIGH LOBBY`,SURVIVAL:`SURVIVAL LOBBY`}[n]||`${n} LOBBY`),document.querySelectorAll(`.mode-game-card[data-mode-card]`).forEach(e=>{e.classList.toggle(`active`,e.dataset.modeCard===n)}),z()};function pt(e,t=Date.now()){if(!e)return!1;let n=String(e.status||`upcoming`).trim().toLowerCase();if(n!==`upcoming`&&n!==`live`)return!1;let r=Number(e.matchTimestampMs||0);return!(r>0&&t>=r)}function mt(e,t,n=Date.now()){if(!e)return!1;let r=String(e.status||`upcoming`).trim().toLowerCase();if(r===`completed`||r===`cancelled`)return!1;let i=Number(e.matchTimestampMs||0);return i>0&&n>=i?!!t&&n<i+ut:!0}function z(e=!1){let t=document.getElementById(`tournament-grid`),n=document.getElementById(`matches-filter-count`);if(!me){n&&(n.textContent=`Loading...`),t.innerHTML=Ce(4);return}let r=new Set(N.joins.filter(e=>e.status!==`refunded`).map(e=>e.tournamentId)),i=new Set(N.joins.filter(e=>e.status===`joined`).map(e=>e.tournamentId)),a=Date.now(),o=N.tournaments.filter(e=>mt(e,i.has(e.id),a)),s=o.filter(e=>N.activeFilter===`ALL`||R(e.mode)===N.activeFilter);n&&(n.textContent=`${s.length} ${s.length===1?`Match`:`Matches`}`),t.innerHTML=o.length===0?`
          <div class="match-card" style="grid-column:1/-1; text-align:center; padding:28px 18px;">
            <h3 class="match-title">Abhi Koi Match List Nahi Hua Hai</h3>
            <p class="match-meta">Coming soon</p>
          </div>
        `:s.length===0?`
          <div class="match-card" style="grid-column:1/-1; text-align:center; padding:26px 18px;">
            <h3 class="match-title">No ${U(N.activeFilter===`ALL`?``:N.activeFilter+` `)}Matches Found</h3>
            <p class="match-meta">Coming soon</p>
            <button type="button" class="join-btn ripple-trigger" style="max-width:210px; margin:12px auto 0;" onclick="openMatchesFilter('ALL')">View All Matches</button>
          </div>
        `:s.map((t,n)=>{let o=Math.max(1,Number(t.slotsTotal||1)),s=Math.max(0,Number(t.slotsFilled||0)),c=Math.min(1,s/o),l=Math.max(0,o-s),u=Number(t.entryFee||0),d=u===0?`FREE`:`₹${u}`,f=Number(t.perKillPrize||0),p=t.matchType===`Solo`||t.matchType===`Duo`||t.matchType===`Squad`?t.matchType:[`DUO`,`CS 2VS2`,`LW 2VS2`,`CS ONE TAP`,`LW ONE TAP`].includes(String(t.mode||``).trim().toUpperCase())?`Duo`:[`SQUAD`,`4V4 LOBBY`].includes(String(t.mode||``).trim().toUpperCase())?`Squad`:`Solo`,m=String(t.version||``).trim().toUpperCase()===`FPP`?`FPP`:`TPP`,h=t.status===`live`,g=t.status===`cancelled`,_=t.status===`completed`,v=r.has(t.id),y=i.has(t.id),b=s>=o,x=Number(t.matchTimestampMs||0),S=x>0?x+ut:0,C=y&&x>0&&a>=x&&a<S,w=x>0?y?S:x:0,ee=Math.max(0,Math.floor(((t.matchTimestampMs||a)-a)/1e3)),T=Math.max(0,Math.floor((S-a)/1e3)),te=C?h?`<span class="live-badge" data-grace-end-ms="${S}"><span class="live-dot"></span>LIVE · ${I(T)}</span>`:`<span class="t-countdown" data-grace-end-ms="${S}" style="color:#D97706; border-color:rgba(217,119,6,0.35); background:rgba(245,158,11,0.10);">STARTED · ${I(T)}</span>`:h?`<span class="live-badge"><span class="live-dot"></span>LIVE</span>`:g?`<span class="t-countdown" style="color:#DC2626; border-color:rgba(220,38,38,0.35);">CANCELLED · REFUNDED</span>`:_?`<span class="t-countdown" style="color:#059669; border-color:rgba(5,150,105,0.35);">COMPLETED</span>`:`<span class="t-countdown" data-countdown-ms="${t.matchTimestampMs}">Starts in ${I(ee)}</span>`,E=`JOIN NOW`,D=``,O=!1;return v?(E=`JOINED ✓`,D=`joined`,O=!0):g?(E=`CANCELLED`,D=`cancelled`,O=!0):_?(E=`ENDED`,D=`cancelled`,O=!0):b&&(E=`MATCH FULL`,D=`cancelled`,O=!0),`
          <article class="t-card ${h?`is-live-card`:``} ${e?`animate-enter`:``}" data-lobby-expire-ms="${w}" data-start-ms="${x}" data-in-grace="${C?`1`:`0`}" style="${e?`animation-delay: ${n*70}ms`:``}" onclick="openMatchPlayersModal('${U(t.id)}')">
            <div class="t-media">
              <img src="${U(t.image)}" alt="${U(t.map)}" referrerpolicy="no-referrer" onerror="this.style.display='none'" />
              <div class="t-media-scrim"></div>
              <div class="t-media-top">
                <span class="t-mode-line">${U(R(t.mode))} &middot; ${U(t.map)}</span>
                ${te}
              </div>
              <div class="t-media-bottom">
                <div class="t-card-emblem">
                  <img src="/assets/aistudio/image_c46b053b_705aef50.jpg" alt="FF" referrerpolicy="no-referrer" />
                </div>
                <div style="min-width:0; flex:1;">
                  <h3 class="t-title">${U(t.name)}</h3>
                  <div class="t-time-label">Time: ${U(t.matchDate)} at ${U(t.matchTime)}</div>
                </div>
              </div>
            </div>

            <div class="t-body">
              <div class="t-spec-box">
                <div class="t-metrics-row">
                  <div class="t-metric">
                    <span class="t-metric-label">PRIZE POOL</span>
                    <span class="t-metric-val font-num">&#8377;${Number(t.prizePool||0)}</span>
                  </div>
                  <div class="t-metric">
                    <span class="t-metric-label">PER KILL</span>
                    <span class="t-metric-val font-num">&#8377;${f}</span>
                  </div>
                  <div class="t-metric">
                    <span class="t-metric-label">ENTRY FEE</span>
                    <span class="t-metric-val font-num">${d}</span>
                  </div>
                </div>

                <div class="t-submeta-row">
                  <div><span>TYPE</span><strong>${U(p)}</strong></div>
                  <div><span>VERSION</span><strong>${U(m)}</strong></div>
                  <div><span>MAP</span><strong>${U(t.map||`Bermuda`)}</strong></div>
                </div>
              </div>

              <div class="t-slots-footer">
                <div class="t-slots-block">
                  <div class="t-slots-header">
                    <span class="t-slots-left ${l===0?`full-alert`:``}">${l===0?`No spots left! Full`:`Only ${l} spots left`}</span>
                    <span class="t-slots-count font-num">${s}/${o}</span>
                  </div>
                  <div class="slot-bar-track">
                    <div class="slot-bar-fill" style="transform: scaleX(${c})"></div>
                  </div>
                </div>

                <button
                  type="button"
                  class="join-btn ripple-trigger ${D}"
                  onclick="event.stopPropagation(); handleJoinClick('${U(t.id)}', this)"
                  ${O?`disabled`:``}
                >${E}</button>
              </div>
              ${v&&!g&&!_?(()=>{let e=N.roomsByTournament[t.id];return e?`
                    <div class="room-box" style="margin-top:10px; padding:10px 12px; gap:8px;" onclick="event.stopPropagation();">
                      <div class="room-box-head">
                        <span class="room-status-label">Custom Room Details</span>
                        <span class="unlock-timer unlocked">Room ID &amp; Pass Live</span>
                      </div>
                      <div class="cred-grid">
                        <div class="cred-item" style="padding:7px 10px;">
                          <span class="cred-label">Room ID</span>
                          <span class="cred-value">${U(e.roomId)}</span>
                        </div>
                        <div class="cred-item" style="padding:7px 10px;">
                          <span class="cred-label">Password</span>
                          <span class="cred-value">${U(e.roomPassword)}</span>
                        </div>
                      </div>
                      <button type="button" class="secondary-btn ripple-trigger" style="min-height:36px;" onclick="event.stopPropagation(); copyRoomCreds('${U(t.id)}')">
                        Copy Room ID &amp; Pass
                      </button>
                    </div>
                  `:`
                  <div class="room-box" style="margin-top:10px; padding:9px 12px; gap:4px; border-color:#E5E7EB;" onclick="event.stopPropagation();">
                    <div class="room-box-head">
                      <span class="room-status-label">Custom Room Details</span>
                      <span class="unlock-timer">Waiting for Admin</span>
                    </div>
                  </div>
                `})():``}
            </div>
          </article>
        `}).join(``)}function B(e){return Math.round(Number(e||0)*100)/100}var V=null;window.handleJoinClick=async function(e,t){let n=N.tournaments.find(t=>t.id===e);if(!n){q(`Tournament not found. Please refresh.`);return}if(n.isFallback){q(`Preview tournament: Ask Admin to publish live tournaments in Admin Panel.`);return}if(!N.user||!N.profile){q(`Please login first to join this match.`),openLoginModal();return}if(N.profile.banned){$(!0);return}let r=B(n.entryFee||0),i=B(N.profile.walletBalance||0);if(i<r){Zt(n,i);return}let a=String(N.profile.ffUid||``).trim();if(!/^[0-9]{5,20}$/.test(a)){q(`Please set a valid numeric Free Fire UID (5-20 digits) first.`),openEditProfileModal();return}let o=t?t.textContent:`JOIN NOW`;t&&(t.classList.remove(`is-bouncing`),t.offsetWidth,t.classList.add(`is-bouncing`),t.disabled=!0,t.textContent=`LOADING...`);let s=!1;K(ke(n));try{let e=`${n.id}_${N.user.uid}`,t=await m(c(O,`joins`,e));if(t.exists()){let e=t.data();closeModal(),q(e.status===`refunded`?`Your previous slot in this match was refunded.`:`You have already joined this tournament!`),z();return}let[r,i,a]=await Promise.all([m(c(O,`users`,N.user.uid)),m(c(O,`tournaments`,n.id)),b(p(O,`tournaments`,n.id,`slots`))]);if(!r.exists())throw Error(`Player profile document not found in Firestore. Please re-login.`);if(!i.exists())throw Error(`Tournament no longer exists in Firestore.`);let o=r.data(),l=i.data();if(o.banned){closeModal(),N.profile=o,Pt(),W(),$(!0),z();return}if(l.status!==`upcoming`&&l.status!==`live`){closeModal(),q(`Cannot join: match status is "${l.status}".`),z();return}if(!pt(l)){closeModal(),q(`Match ka time khatam ho gaya hai, lobby band ho chuki hai.`),z();return}let u=B(o.walletBalance||0);if(u<B(l.entryFee||0)){s=!0,Zt(l,u),z();return}let d=Math.floor(Number(l.slotsFilled||0)),f=Math.floor(Number(l.slotsTotal||0));if(d>=f){closeModal(),q(`Tournament slots just filled up!`),z();return}let h=String(o.ffUid||``).trim();if(!/^[0-9]{5,20}$/.test(h)){s=!0,q(`Please update your Free Fire UID (5-20 digits) in Profile before joining.`),z(),openEditProfileModal();return}let g=new Map;a.docs.forEach(e=>{let t=e.data();g.set(Number(t.slotNumber),String(t.userName||`Booked`))});let _=0;for(let e=1;e<=f;e++)g.has(e)||_++;if(_===0){closeModal(),q(`All slots are full!`),z();return}let v=o.name&&o.name!==`PRO PLAYER`?String(o.name).trim().slice(0,24):``,y=l.matchType===`Solo`||l.matchType===`Duo`||l.matchType===`Squad`?l.matchType:[`DUO`,`CS 2VS2`,`LW 2VS2`,`CS ONE TAP`,`LW ONE TAP`].includes(String(l.mode||``).trim().toUpperCase())?`Duo`:[`SQUAD`,`4V4 LOBBY`].includes(String(l.mode||``).trim().toUpperCase())?`Squad`:`Solo`;V={tId:n.id,tourn:l,matchType:y,totalSlots:f,takenMap:g,selectedSlot:null,ffName:v},s=!0,yt()}catch(e){s||closeModal(),j(e,A.GET,`tournaments/${n.id}/slots`),q(`Slots load error: ${e?.message||String(e)||`Could not load slots`}`)}finally{t&&t.isConnected&&(t.disabled=!1,t.textContent=o||`JOIN NOW`)}};var ht=`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;function gt(e){let t=String(e?.matchType||``).trim();if(t===`Solo`||t===`Duo`||t===`Squad`)return t;let n=String(e?.mode||``).trim().toUpperCase();return[`DUO`,`CS 2VS2`,`LW 2VS2`,`CS ONE TAP`,`LW ONE TAP`].includes(n)?`Duo`:[`SQUAD`,`4V4 LOBBY`].includes(n)?`Squad`:`Solo`}function _t(e,t){let n=Number(t||0);return n?e===`Duo`?`Team ${Math.ceil(n/2)} · ${(n-1)%2==0?`A`:`B`} (Slot #${n})`:e===`Squad`?`Team ${Math.ceil(n/4)} · ${[`A`,`B`,`C`,`D`][(n-1)%4]||`A`} (Slot #${n})`:`Slot #${n}`:`Select a slot`}function vt(e,t,n){let r=t.has(e),i=n===e,a=r?t.get(e):``;return`
        <button
          type="button"
          class="slot-chk-btn ${r?`taken`:``} ${i?`selected`:``}"
          data-slot-num="${e}"
          title="${r?`Booked by ${U(a)}`:`Slot #${e}`}"
          aria-label="${r?`Slot ${e} booked`:`Select slot ${e}`}"
          ${r?`disabled`:`onclick="selectJoinSlot(${e}, this)"`}
        >${r||i?ht:``}</button>
      `}function yt(){let e=V;if(!e)return;let t=e.matchType||gt(e.tourn);e.matchType=t;let n=B(e.tourn.entryFee||0),r=n===0?`FREE`:`₹${n}`,i=``;if(t===`Duo`){let t=Math.ceil(e.totalSlots/2),n=[];for(let r=1;r<=t;r++){let t=(r-1)*2+1,i=(r-1)*2+2;n.push(`
            <div class="slot-team-row duo">
              <div class="slot-team-num">${r}</div>
              <div>${t<=e.totalSlots?vt(t,e.takenMap,e.selectedSlot):``}</div>
              <div>${i<=e.totalSlots?vt(i,e.takenMap,e.selectedSlot):``}</div>
            </div>
          `)}i=`
          <div class="slot-team-pill-hdr duo">
            <div>Team</div><div>A</div><div>B</div>
          </div>
          <div class="slot-team-list">${n.join(``)}</div>
        `}else if(t===`Squad`){let t=Math.ceil(e.totalSlots/4),n=[];for(let r=1;r<=t;r++){let t=(r-1)*4;n.push(`
            <div class="slot-team-row squad">
              <div class="slot-team-num">${r}</div>
              <div>${t+1<=e.totalSlots?vt(t+1,e.takenMap,e.selectedSlot):``}</div>
              <div>${t+2<=e.totalSlots?vt(t+2,e.takenMap,e.selectedSlot):``}</div>
              <div>${t+3<=e.totalSlots?vt(t+3,e.takenMap,e.selectedSlot):``}</div>
              <div>${t+4<=e.totalSlots?vt(t+4,e.takenMap,e.selectedSlot):``}</div>
            </div>
          `)}i=`
          <div class="slot-team-pill-hdr squad">
            <div>Team</div><div>A</div><div>B</div><div>C</div><div>D</div>
          </div>
          <div class="slot-team-list">${n.join(``)}</div>
        `}else{let t=[];for(let n=1;n<=e.totalSlots;n++)t.push(`
            <div class="slot-solo-cell">
              <span class="slot-solo-num">${n}</span>
              ${vt(n,e.takenMap,e.selectedSlot)}
            </div>
          `);i=`<div class="slot-solo-grid">${t.join(``)}</div>`}K(`
        <div class="slot-screen-header">
          <button type="button" class="slot-screen-back" aria-label="Back" onclick="closeModal()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </button>
          <h3 class="slot-screen-title">Choose your match slot</h3>
        </div>
        <p class="deposit-sheet-subtitle" style="margin-bottom:12px;">${U(e.tourn.name)} &middot; ${U(t)} &middot; Entry ${r}</p>

        ${i}

        <div class="slot-selected-bar">
          <span>Selected (${U(t)})</span>
          <strong id="selected-slot-preview" class="font-num" style="color:#5B21B6; font-size:0.9rem;">${e.selectedSlot?U(_t(t,e.selectedSlot)):`Select a slot`}</strong>
        </div>

        <button type="button" id="join-slot-next-btn" class="slot-next-btn ${e.selectedSlot?`ready`:``} ripple-trigger" onclick="goToJoinFfNameStep()">
          NEXT
        </button>
      `,{depositSheet:!0})}window.selectJoinSlot=function(e,t){if(!V||V.takenMap.has(e))return;V.selectedSlot=e,document.querySelectorAll(`.slot-chk-btn.selected`).forEach(e=>{e.classList.remove(`selected`),e.innerHTML=``}),t&&(t.classList.add(`selected`),t.innerHTML=ht);let n=document.getElementById(`selected-slot-preview`);n&&(n.textContent=_t(V.matchType||`Solo`,e));let r=document.getElementById(`join-slot-next-btn`);r&&r.classList.add(`ready`)},window.goToJoinFfNameStep=function(){let e=V;if(!e)return;if(!e.selectedSlot){q(`Pehle apna slot number select karein!`);return}let t=B(e.tourn.entryFee||0),n=t===0?`FREE`:`₹${t}`,r=String(N.profile?.ffUid||``),i=_t(e.matchType||`Solo`,e.selectedSlot);K(`
        <div class="deposit-sheet-topbar">
          <button type="button" class="deposit-back-btn" aria-label="Change Slot" onclick="renderJoinSlotStepFromUi()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </button>
          <h3 class="deposit-sheet-title">CONFIRM ENTRY</h3>
          <span aria-hidden="true"></span>
        </div>
        <p class="deposit-sheet-subtitle">Apna Free Fire Name daalein aur entry confirm karein</p>

        <div class="slot-summary-card">
          <div class="slot-summary-item">
            <span>Tournament</span>
            <strong>${U(e.tourn.name)}</strong>
          </div>
          <div class="slot-summary-item">
            <span>Selected Slot</span>
            <strong class="font-num" style="color:#6D28D9;">${U(i)}</strong>
          </div>
          <div class="slot-summary-item">
            <span>Entry Fee</span>
            <strong class="font-num">${n}</strong>
          </div>
          <div class="slot-summary-item">
            <span>FF UID</span>
            <strong class="font-num">${U(r)}</strong>
          </div>
        </div>

        <div class="deposit-field-group">
          <label class="deposit-field-label" for="join-ff-name-inp">Free Fire Name (In-Game Name) *</label>
          <input id="join-ff-name-inp" class="deposit-field-input" type="text" maxlength="24" value="${U(e.ffName||``)}" placeholder="Apna exact Free Fire Name likhein" />
        </div>

        <button type="button" id="confirm-slot-join-btn" class="deposit-submit-btn ripple-trigger" onclick="confirmSlotBooking()">
          Confirm &amp; Join (${U(i)})
        </button>
        <button type="button" class="secondary-btn ripple-trigger" style="width:100%; margin-top:10px;" onclick="renderJoinSlotStepFromUi()">
          &lsaquo; Change Slot
        </button>
      `,{depositSheet:!0})},window.renderJoinSlotStepFromUi=function(){let e=document.getElementById(`join-ff-name-inp`);e&&V&&(V.ffName=e.value.trim().slice(0,24)),yt()},window.confirmSlotBooking=async function(){let e=V;if(!e||!e.selectedSlot||!N.user)return;let t=(document.getElementById(`join-ff-name-inp`)?.value||``).trim().slice(0,24);if(t.length<2){q(`Valid Free Fire Name enter karein (kam se kam 2 characters)`);return}e.ffName=t;let n=document.getElementById(`confirm-slot-join-btn`);n&&(n.disabled=!0,n.textContent=`Confirming...`);let r=e.tId,i=e.selectedSlot;try{let n=`${r}_${N.user.uid}`,a=await m(c(O,`joins`,n));if(a.exists()){let e=a.data();closeModal(),q(e.status===`refunded`?`Your previous slot in this match was refunded.`:`You have already joined this tournament!`),z();return}let[o,s,l]=await Promise.all([m(c(O,`users`,N.user.uid)),m(c(O,`tournaments`,r)),m(c(O,`tournaments`,r,`slots`,String(i)))]);if(!o.exists())throw Error(`Player profile document not found in Firestore. Please re-login.`);if(!s.exists())throw Error(`Tournament no longer exists in Firestore.`);let u=o.data(),d=s.data();if(u.banned){N.profile=u,closeModal(),$(!0),z();return}if(d.status!==`upcoming`&&d.status!==`live`){closeModal(),q(`Cannot join: match status is "${d.status}".`),z();return}if(!pt(d)){closeModal(),q(`Match ka time khatam ho gaya hai, lobby band ho chuki hai.`),z();return}if(l.exists()){let t=await b(p(O,`tournaments`,r,`slots`)),n=new Map;t.docs.forEach(e=>{let t=e.data();n.set(Number(t.slotNumber),String(t.userName||`Booked`))}),e.takenMap=n,e.selectedSlot=null,e.tourn=d,q(`Slot #${i} abhi book ho gaya! Koi aur slot select karein.`),yt();return}let f=B(u.walletBalance||0),h=B(d.entryFee||0);if(f<h){closeModal(),Zt(d,f),z();return}let g=Math.floor(Number(d.slotsFilled||0));if(g>=Math.floor(Number(d.slotsTotal||0))){closeModal(),q(`Tournament slots just filled up!`),z();return}let _=String(u.ffUid||``).trim();if(!/^[0-9]{5,20}$/.test(_)){closeModal(),q(`Please update your Free Fire UID (5-20 digits) in Profile before joining.`),z(),openEditProfileModal();return}let y=St(u),x=B(wt(u)),S=B(Math.max(0,f-y-x)),C=B(Math.min(y,h)),w=B(Math.max(0,h-C)),ee=B(Math.min(S,w)),T=B(Math.max(0,w-ee)),te=B(f-h),D=B(Math.max(0,Math.min(te,y-C))),k=B(Math.max(0,Math.min(te-D,x-T))),A=Math.floor(Number(u.matches||0))+1,j=v(O);j.set(c(O,`tournaments`,r,`slots`,String(i)),{userId:N.user.uid,slotNumber:i,userName:t,ffUid:_,createdAt:E()}),j.set(c(O,`joins`,n),{tournamentId:r,tournamentName:String(d.name||e.tourn.name).slice(0,64),mode:d.mode,map:d.map,matchTimestampMs:Number(d.matchTimestampMs||Date.now()),userId:N.user.uid,userName:t,ffUid:_,slotNumber:i,entryPaid:h,kills:0,prizeWon:0,status:`joined`,createdAt:E()}),j.update(c(O,`tournaments`,r),{slotsFilled:g+1,updatedAt:E()}),j.update(c(O,`users`,N.user.uid),{walletBalance:te,winningBalance:k,bonusBalance:D,matches:A,updatedAt:E()}),h>0&&j.set(c(p(O,`transactions`)),{userId:N.user.uid,title:`${String(d.name||`Match`).slice(0,65)} Entry Fee`.slice(0,80),type:`debit`,category:`entry`,amount:h,status:`completed`,referenceId:String(r).slice(0,128),createdAt:E()});try{await j.commit()}catch(t){if(t?.code===`already-exists`){let t=await b(p(O,`tournaments`,r,`slots`)),n=new Map;t.docs.forEach(e=>{let t=e.data();n.set(Number(t.slotNumber),String(t.userName||`Booked`))}),e.takenMap=n,e.selectedSlot=null,q(`Slot #${i} abhi book ho gaya! Koi aur slot select karein.`),yt();return}throw t}V=null,$t(),Xt(d,i,t),z(),setTimeout(()=>xt(),350)}catch(t){j(t,A.WRITE,`joins/${r}_${N.user.uid}`);let n=t?.code||`booking-error`,i=t?.message||String(t)||`Unknown Firestore error`;q(`Booking failed (${n}): ${i}`),Qt(e.tourn,n,i),z()}};var bt=null;function xt(){if(!N.user||N.joins.length===0){bt&&=(clearTimeout(bt),null);for(let e of P.values())e();P.clear();return}let e=new Map(N.tournaments.map(e=>[e.id,e])),t=new Set;for(let n of N.joins)dt(n,e)&&t.add(n.tournamentId);for(let[e,n]of P.entries())t.has(e)||(n(),P.delete(e),delete N.roomsByTournament[e]);for(let e of t){if(P.has(e))continue;let t=!1,n=d(c(O,`tournaments`,e,`private`,`room`),n=>{if(n.exists()){let r=n.data(),i=N.roomsByTournament[e],a=!i||i.roomId!==r.roomId||i.roomPassword!==r.roomPassword;N.roomsByTournament[e]=r,H(),z();let o=`room_${N.user.uid}_${e}_${r.roomId}_${r.roomPassword}`;(!un(o)||t&&a)&&(ln(o),pn(e,r))}else N.roomsByTournament[e]&&(delete N.roomsByTournament[e],H(),z());t=!0},()=>{let t=P.get(e);if(t){try{t()}catch{}P.delete(e)}bt||=setTimeout(()=>{bt=null,xt()},1200)});P.set(e,n)}}function H(){let e=document.getElementById(`matches-list`),t=document.getElementById(`nav-matches-badge`),n=document.getElementById(`my-matches-filter-count`);if(!he||N.user&&(!_e||!me)){n&&(n.textContent=`Loading...`),e.innerHTML=we(3);return}let r=new Map(N.tournaments.map(e=>[e.id,e])),i=N.joins.filter(e=>dt(e,r));if(t.textContent=i.length,L(),!N.user){n&&(n.textContent=`0 Matches`),e.innerHTML=`
          <div class="match-card" style="grid-column:1/-1; text-align:center; padding:30px 18px;">
            <h3 class="match-title">Sign In to View Joined Matches</h3>
            <p class="match-meta">Log in with Google or Gmail/Mobile to access your booked slots and private Room IDs.</p>
            <button type="button" class="join-btn ripple-trigger" style="max-width:220px; margin:12px auto 0;" onclick="openLoginModal()">Login Now</button>
          </div>
        `;return}let a=i.filter(e=>{let t=r.get(e.tournamentId),n=!0;N.matchesFilter===`live`?n=t?.status===`live`:N.matchesFilter===`upcoming`&&(n=!t||t.status===`upcoming`);let i=R(e.mode||t?.mode||``),a=N.matchesModeFilter===`ALL`||i===R(N.matchesModeFilter);return n&&a});if(n&&(n.textContent=`${a.length} ${a.length===1?`Match`:`Matches`}`),a.length===0){e.innerHTML=`
          <div class="match-card" style="grid-column:1/-1; text-align:center; padding:30px 18px;">
            <h3 class="match-title">${i.length===0?`No Active Joined Matches`:`No Matching Active Matches`}</h3>
            <p class="match-meta">${i.length===0?`Home se lobby select karke match join kare`:`Sabhi active matches dekhne ke liye neeche tap karein.`}</p>
            <button type="button" class="join-btn ripple-trigger" style="max-width:220px; margin:12px auto 0;" onclick="${i.length===0?`openMatchesFilter('ALL')`:`resetMyMatchesFilters()`}">${i.length===0?`Browse Matches`:`Show All Active Matches`}</button>
          </div>
        `;return}let o=Date.now();e.innerHTML=a.map(e=>{let t=r.get(e.tournamentId),n=Number(t&&t.matchTimestampMs||e.matchTimestampMs||0),i=n>0?n+ut:0,a=n>0&&o>=n&&o<i,s=Math.max(0,Math.floor((i-o)/1e3)),c=N.roomsByTournament[e.tournamentId],l=c?c.roomId:`****`,u=c?c.roomPassword:`****`,d=!c,f=c?`Room ID & Pass Live`:`Waiting for Admin`;return`
          <article class="match-card" data-match-expire-ms="${i}" data-start-ms="${n}" data-in-grace="${a?`1`:`0`}" style="cursor:pointer;" onclick="openMatchPlayersModal('${U(e.tournamentId)}')">
            <div class="match-card-top">
              <div>
                <h3 class="match-title">${U(e.tournamentName)}</h3>
                <div class="match-meta">${U(R(e.mode))} &middot; ${U(e.map)} &middot; Status: ${U(e.status).toUpperCase()}${a?` &middot; <span data-grace-end-ms="${i}" style="color:#D97706; font-weight:700;">Active · ${I(s)}</span>`:``}</div>
              </div>
              <span class="slot-tag">Slot No. ${e.slotNumber}</span>
            </div>

            <div class="room-box">
              <div class="room-box-head">
                <span class="room-status-label">Custom Room Details</span>
                <span class="unlock-timer ${c?`unlocked`:``}">${f}</span>
              </div>
              <div class="cred-grid">
                <div class="cred-item">
                  <span class="cred-label">Room ID</span>
                  <span class="cred-value ${d?`is-blurred`:``}">${U(l)}</span>
                </div>
                <div class="cred-item">
                  <span class="cred-label">Password</span>
                  <span class="cred-value ${d?`is-blurred`:``}">${U(u)}</span>
                </div>
              </div>
            </div>

            <div class="match-card-actions">
              ${c?`
                <button type="button" class="secondary-btn ripple-trigger" onclick="event.stopPropagation(); copyRoomCreds('${U(e.tournamentId)}')">
                  Copy Room ID &amp; Pass
                </button>
              `:``}
              <button type="button" class="secondary-btn ripple-trigger" onclick="event.stopPropagation(); openMatchPlayersModal('${U(e.tournamentId)}')">
                Joined Players
              </button>
              <button type="button" class="secondary-btn ripple-trigger" onclick="event.stopPropagation(); openResultsModal('${U(e.tournamentId)}')">
                View Result
              </button>
            </div>
          </article>
        `}).join(``)}window.copyRoomCreds=function(e){let t=N.roomsByTournament[e];t&&(navigator.clipboard&&navigator.clipboard.writeText(`Room ID: ${t.roomId} | Pass: ${t.roomPassword}`).catch(()=>{}),q(`Copied! ID: ${t.roomId} | Pass: ${t.roomPassword}`))},window.refreshOrCopyRoom=window.copyRoomCreds;function U(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function St(e){if(!e)return 0;let t=B(Number(e.walletBalance||0)),n=Number(e.bonusBalance||0);return B(Math.max(0,Math.min(t,n)))}function Ct(e){if(!e)return 0;let t=B(Number(e.walletBalance||0));return B(Math.max(0,t-St(e)))}function wt(e){if(!e)return 0;let t=B(Number(e.walletBalance||0)),n=St(e),r=typeof e.winningBalance==`number`?e.winningBalance:Number(e.totalWinnings||0);return B(Math.max(0,Math.min(t-n,r)))}function Tt(e){if(!e)return 0;let t=Ct(e);return B(Math.max(0,t-wt(e)))}function Et(e,t=720,n=235e3){return new Promise((r,i)=>{if(!e){i(Error(`No file selected`));return}let a=new FileReader;a.onerror=()=>i(Error(`Failed to read image file`)),a.onload=e=>{let a=new Image;a.onerror=()=>i(Error(`Invalid image file`)),a.onload=()=>{let e=Math.min(t,a.width||t),o=Math.round((a.height||e)/(a.width||e)*e),s=document.createElement(`canvas`),c=s.getContext(`2d`),l=.78,u=``;for(let t=0;t<7;t++){if(s.width=Math.max(120,Math.round(e)),s.height=Math.max(120,Math.round(o)),c.fillStyle=`#FFFFFF`,c.fillRect(0,0,s.width,s.height),c.drawImage(a,0,0,s.width,s.height),u=s.toDataURL(`image/jpeg`,l),u.length<=n){r(u);return}l=Math.max(.32,l-.12),e*=.82,o*=.82}u.length<=248e3?r(u):i(Error(`Image too large. Please pick a smaller screenshot.`))},a.src=e.target.result},a.readAsDataURL(e)})}function Dt(){let e=N.user?.uid||`guest`;try{let t=localStorage.getItem(`ff_withdraw_details_${e}`);if(t)return{...JSON.parse(t),paymentMethod:`PhonePe`}}catch{}let t=N.withdrawals[0];return{paymentMethod:`PhonePe`,ffName:t?.userName||N.profile?.name||``,ffUid:t?.ffUid||N.profile?.ffUid||``,accountHolder:t?.accountHolder||N.profile?.name||``,upiId:t?.upiId||``,phoneNumber:t?.phoneNumber||N.profile?.phone||``}}function Ot(e){let t=N.user?.uid||`guest`;try{localStorage.setItem(`ff_withdraw_details_${t}`,JSON.stringify(e))}catch{}W()}function kt(e){return e&&e.depositQrImage&&e.depositQrImage.length>10?`
          <div class="qr-scan-card">
            <img class="qr-scan-img" src="${U(e.depositQrImage)}" alt="Official Deposit QR Code" referrerpolicy="no-referrer" />
            <div style="font-size:0.74rem; font-weight:700; color:#000000;">Scan QR to Pay · ${U(e.depositPayeeName)}</div>
            <div style="font-size:0.68rem; color:#4B5563;">Pay karne ke baad UTR number aur Screenshot submit karein</div>
          </div>
        `:`
        <div class="qr-empty-box">
          <strong>Admin QR Code pending upload.</strong><br/>
          You can pay using the Official UPI ID below &amp; submit UTR + Screenshot.
        </div>
      `}function At(){let e=N.profile?.referCode||``,t=Nt();return e?`Join FF BATTLE ZONE & get ₹5 Signup Bonus + ₹3 Extra with my Refer Code: *${e}*! Play daily Free Fire tournaments: ${t}`:`Join FF BATTLE ZONE Free Fire Tournaments & get ₹5 Signup Bonus! Play now: ${t}`}function jt(){let e=N.profile?.referCode||(N.user?`GENERATING...`:`LOGIN FIRST`),t=N.profile?.referCode?`https://wa.me/?text=${encodeURIComponent(At())}`:`#`,n=document.getElementById(`profile-refer-code-text`),r=document.getElementById(`profile-refer-wa-link`);n&&(n.textContent=e),r&&r.setAttribute(`href`,t)}window.copyReferCode=function(){if(!N.user||!N.profile?.referCode){q(`Refer Code dekhne ke liye pehle Login karein`),openLoginModal();return}let e=N.profile.referCode;navigator.clipboard&&navigator.clipboard.writeText(e).catch(()=>{}),q(`Refer Code copied: ${e}`)},window.handleWhatsAppReferClick=function(e){return!N.user||!N.profile?.referCode?(e&&e.preventDefault(),q(`WhatsApp par share karne ke liye pehle Login karein`),openLoginModal(),!1):!0};function W(){let e=Se();F(`header-wallet-balance`,e),F(`wallet-page-balance`,e),F(`wallet-main-balance`,e),F(`wallet-bonus-balance`,e),F(`wallet-winning-balance`,e),F(`wallet-deposit-balance`,e);let t=N.paymentSettings||M,n=Ct(N.profile),r=St(N.profile),i=wt(N.profile),a=Tt(N.profile),o=document.getElementById(`wallet-main-balance`),s=document.getElementById(`wallet-bonus-balance`),c=document.getElementById(`wallet-winning-balance`),l=document.getElementById(`wallet-deposit-balance`);o&&(o.textContent=`₹${n}`),s&&(s.textContent=`₹${r}`),c&&(c.textContent=`₹${i}`),l&&(l.textContent=`₹${a}`),jt();let u=document.getElementById(`wallet-total-winnings`),d=document.getElementById(`wallet-total-added`);u&&(u.textContent=`₹${N.profile?.totalWinnings||0}`),d&&(d.textContent=`₹${N.profile?.totalAdded||0}`);let f=document.getElementById(`wallet-qr-wrap`);f&&(f.innerHTML=kt(t));let p=document.getElementById(`wallet-deposit-payee`),m=document.getElementById(`wallet-deposit-upi`),h=document.getElementById(`wallet-deposit-range`),g=document.getElementById(`wallet-withdraw-range`),_=document.getElementById(`wallet-withdraw-time`),v=document.getElementById(`wallet-saved-payout-preview`),y=document.getElementById(`custom-deposit-amt`),b=Math.max(30,Number(t.minDeposit)||30),x=Math.max(50,Number(t.minWithdraw)||50);if(p&&(p.textContent=t.depositPayeeName),m&&(m.textContent=t.depositUpiId),h&&(h.textContent=`₹${b} – ₹${t.maxDeposit}`),g&&(g.textContent=`₹${x} – ₹${t.maxWithdraw}`),_&&(_.textContent=t.withdrawTime),y&&(y.min=b,y.max=t.maxDeposit,y.placeholder=`Enter amount (₹${b} - ₹${t.maxDeposit})`),v){let e=Dt();v.textContent=e.upiId?`Saved Payout: ${e.paymentMethod} · ${e.upiId} (${e.accountHolder||`Player`})`:`Saved Payout: Not configured (tap Edit My Payout)`}let S=document.getElementById(`wallet-banned-banner`);S&&S.classList.toggle(`show`,!!N.profile?.banned)}window.copyDepositUpi=function(){let e=N.paymentSettings?.depositUpiId||M.depositUpiId;navigator.clipboard&&navigator.clipboard.writeText(e).catch(()=>{}),q(`Deposit UPI ID copied: ${e}`)},window.setWalletFilter=function(e,t){N.walletFilter=e,document.querySelectorAll(`.ledger-filter-btn`).forEach(e=>e.classList.remove(`active`)),t&&t.classList.add(`active`),G()};function G(){let e=document.getElementById(`wallet-history-list`),t=document.getElementById(`tx-count-label`);if(!he||N.user&&(!ve||!ye||!be)){t&&(t.textContent=`Loading...`),e&&(e.innerHTML=Te(4));return}let n=[...N.transactions.map(e=>({refId:e.referenceId||e.id,title:e.title,time:e.createdAt?.toDate?e.createdAt.toDate().toLocaleString():`Just now`,amount:e.amount,type:e.type,categoryGroup:e.category===`topup`?`deposits`:e.category===`withdraw`?`withdrawals`:`other`,badge:e.status===`completed`?`Successful`:e.status||`Successful`,statusKind:e.status===`rejected`?`rejected`:`success`,ts:e.createdAt?.toMillis?.()||Date.now()})),...N.depositRequests.filter(e=>e.status!==`approved`).map(e=>({refId:`UTR ${e.utrNumber}`,title:`QR Deposit (${e.paymentApp})${e.status===`rejected`&&e.adminNote?` — `+e.adminNote:``}`,time:e.createdAt?.toDate?e.createdAt.toDate().toLocaleString():`Pending`,amount:e.amount,type:`credit`,categoryGroup:`deposits`,badge:e.status===`pending`?`Pending Approval`:`Rejected`,statusKind:e.status===`pending`?`pending`:`rejected`,ts:e.createdAt?.toMillis?.()||Date.now()})),...N.withdrawals.filter(e=>e.status===`pending`||e.status===`rejected`).map(e=>({refId:`${e.paymentMethod||`PhonePe`} · ${e.upiId}`,title:e.status===`rejected`&&e.coinsDeducted?`Withdraw Winning (Refunded to Wallet)`:`Withdraw Winning`,time:e.createdAt?.toDate?e.createdAt.toDate().toLocaleString():`Pending`,amount:e.amount,type:`debit`,categoryGroup:`withdrawals`,badge:e.status===`pending`?`Pending`:`Rejected`,statusKind:e.status===`pending`?`pending`:`rejected`,ts:e.createdAt?.toMillis?.()||Date.now()}))].sort((e,t)=>t.ts-e.ts),r=N.walletFilter===`ALL`?n:n.filter(e=>e.categoryGroup===N.walletFilter||e.type===N.walletFilter);t&&(t.textContent=`${r.length} records`),e.innerHTML=r.length===0?`<p style="font-size:13px; color:#4B5563; text-align:center; padding:26px 12px 14px;">No transactions yet</p>`:r.map(e=>{let t=e.type===`credit`;return`
          <article class="tx-card-item">
            <div class="tx-card-datebar">${U(e.time)}</div>
            <div class="tx-card-body">
              <div class="tx-card-left">
                <div class="history-icon ${e.type}">${t?`+`:`-`}</div>
                <div style="min-width:0;">
                  <div class="history-name">${U(e.title)}</div>
                  <div class="history-ref">#id : ${U(e.refId)}</div>
                </div>
              </div>
              <div class="tx-card-right">
                <div class="history-amt ${e.type}">${t?`+`:`-`} &#8377;${e.amount}</div>
                <span class="tx-status-tag ${e.statusKind}">${U(e.badge)}</span>
              </div>
            </div>
          </article>
        `}).join(``)}window.openQuickAddModal=function(e=30){N.user?N.profile?.banned?$(!0):openUpiCheckoutModal(e):(q(`Deposit karne ke liye pehle Login karein`),openLoginModal())},window.openCustomDeposit=function(){if(N.profile?.banned){$(!0);return}let e=N.paymentSettings||M,t=Number(document.getElementById(`custom-deposit-amt`)?.value);!t||t<e.minDeposit||t>e.maxDeposit?q(`Enter deposit amount between ₹${e.minDeposit} and ₹${e.maxDeposit}`):openUpiCheckoutModal(t)},window.openModalCustomDeposit=function(){if(N.profile?.banned){$(!0);return}let e=N.paymentSettings||M,t=Number(document.getElementById(`modal-deposit-amt`)?.value);!t||t<e.minDeposit||t>e.maxDeposit?q(`Enter deposit amount between ₹${e.minDeposit} and ₹${e.maxDeposit}`):openUpiCheckoutModal(t)};var Mt=`https://ffbattlezone-coral.vercel.app`;function Nt(){return Mt}window.openShareAppModal=function(){let e=Nt(),t=N.profile?.referCode||``,n=At(),r=`https://wa.me/?text=${encodeURIComponent(n)}`;K(`
        <div class="modal-icon-circle">&#127873;</div>
        <h3 class="modal-title">REFER &amp; EARN ₹3</h3>
        <p class="modal-subtitle">Apne dost ke saath Refer Code aur App link share karein!</p>
        ${t?`
          <div class="refer-code-strip" style="margin-bottom:12px;">
            <div class="refer-code-meta" style="text-align:left;">
              <div class="refer-code-lbl">Your Refer Code</div>
              <div class="refer-code-val">${U(t)}</div>
            </div>
            <button type="button" class="refer-copy-btn ripple-trigger" onclick="copyReferCode()">Copy Code</button>
          </div>
        `:``}
        <div class="modal-input-group">
          <label class="modal-input-label" for="share-app-url">Official App Share Link</label>
          <input id="share-app-url" class="modal-input" type="text" readonly value="${e}" onclick="this.select()" />
        </div>
        <div class="modal-btn-row" style="margin-bottom:10px;">
          <button type="button" class="join-btn ripple-trigger" onclick="copyAppShareLink()">Copy Link</button>
          <button type="button" class="secondary-btn ripple-trigger" onclick="nativeShareApp()">Share</button>
        </div>
        <a href="${r}" target="_blank" rel="noopener noreferrer" class="refer-share-wa-btn ripple-trigger" style="margin-bottom:10px;">
          Share on WhatsApp
        </a>
        <button type="button" class="secondary-btn ripple-trigger" style="width:100%;" onclick="closeModal()">Close</button>
      `)},window.copyAppShareLink=function(){let e=document.getElementById(`share-app-url`)?.value||Nt();navigator.clipboard&&navigator.clipboard.writeText(e).catch(()=>{}),q(`Public app share link copied!`)},window.nativeShareApp=async function(){let e=Nt();if(navigator.share)try{await navigator.share({title:`FF BATTLE ZONE — Free Fire Tournaments`,text:`Join FF BATTLE ZONE Free Fire Tournaments and win cash prizes!`,url:e});return}catch{}copyAppShareLink()},window.updateDepositPayAmountLabel=function(e){let t=document.getElementById(`deposit-pay-amount-label`);if(!t)return;let n=Number(e);t.textContent=Number.isFinite(n)&&n>0?String(n):`0`},window.handleDepositScreenshotPick=async function(e){let t=e.target.files?.[0],n=document.getElementById(`deposit-ss-preview-wrap`),r=document.getElementById(`deposit-file-name-label`);if(!t)N.pendingDepositScreenshot=``,r&&(r.textContent=`No file chosen`),n&&(n.innerHTML=``);else{r&&(r.textContent=t.name),n&&(n.innerHTML=`<div style="font-size:0.74rem; color:#4B5563;">Compressing screenshot...</div>`);try{let e=await Et(t,720,235e3);N.pendingDepositScreenshot=e,n&&(n.innerHTML=`<img class="ss-preview-img" src="${e}" alt="Payment Screenshot Preview" referrerpolicy="no-referrer" />`)}catch(e){N.pendingDepositScreenshot=``,r&&(r.textContent=`No file chosen`),n&&(n.innerHTML=``),q(e.message||`Could not process screenshot`)}}},window.openUpiCheckoutModal=function(e=30){if(!N.user||!N.profile){q(`Deposit karne ke liye pehle Login karein`),openLoginModal();return}if(N.profile.banned){$(!0);return}let t=N.paymentSettings||M,n=Math.max(30,Number(t.minDeposit)||30),r=Math.min(1e5,Number(t.maxDeposit)||1e4),i=Number(e),a=Number.isFinite(i)&&i>0?Math.max(n,Math.min(r,i)):n,o=t&&t.depositQrImage&&t.depositQrImage.length>10?`
          <div class="deposit-qr-compact">
            <img src="${U(t.depositQrImage)}" alt="Official Deposit QR Code" referrerpolicy="no-referrer" />
            <div>
              <div style="font-size:0.8rem; font-weight:700; color:#111827;">Scan QR to Pay</div>
              <div style="font-size:0.74rem; color:#4B5563; margin-top:2px;">Pay via PhonePe &amp; enter UTR below</div>
            </div>
          </div>
        `:``;N.pendingDepositScreenshot=``,K(`
        <div class="deposit-sheet-topbar">
          <button type="button" class="deposit-back-btn" aria-label="Back" onclick="closeModal()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
          </button>
          <h3 class="deposit-sheet-title">PHONEPE DEPOSIT</h3>
          <span aria-hidden="true"></span>
        </div>
        <p class="deposit-sheet-subtitle">Pay &#8377;<span id="deposit-pay-amount-label">${a}</span> via PhonePe</p>

        <div class="deposit-upi-banner">
          <div class="deposit-upi-meta">
            <div class="deposit-upi-payee">${U(t.depositPayeeName)}</div>
            <div class="deposit-upi-id">UPI ID ${U(t.depositUpiId)}</div>
          </div>
          <button type="button" class="deposit-copy-pill ripple-trigger" onclick="copyDepositUpi()">Copy</button>
        </div>

        ${o}

        <div class="deposit-field-group">
          <label class="deposit-field-label" for="deposit-amount-inp">Amount</label>
          <input id="deposit-amount-inp" class="deposit-field-input" type="number" min="${n}" max="${r}" value="${a}" placeholder="${n}" oninput="updateDepositPayAmountLabel(this.value)" />
        </div>

        <div class="deposit-field-group">
          <label class="deposit-field-label" for="demo-upi-app">Payment Method</label>
          <input id="demo-upi-app" class="deposit-field-input" type="text" value="PhonePe" readonly />
        </div>

        <div class="deposit-field-group">
          <label class="deposit-field-label" for="deposit-sender-upi">Your UPI ID *</label>
          <input id="deposit-sender-upi" class="deposit-field-input" type="text" maxlength="40" placeholder="9876543210@ybl" value="${U(Dt().upiId||``)}" />
        </div>

        <div class="deposit-field-group">
          <label class="deposit-field-label" for="deposit-utr-ref">UTR Number *</label>
          <input id="deposit-utr-ref" class="deposit-field-input" type="text" maxlength="32" value="" placeholder="Enter 12-digit UTR" />
        </div>

        <div class="deposit-field-group">
          <label class="deposit-field-label" for="deposit-screenshot-file">Upload Screenshot *</label>
          <div class="deposit-upload-zone">
            <div class="deposit-upload-row">
              <label for="deposit-screenshot-file" class="deposit-choose-btn">Choose File</label>
              <input id="deposit-screenshot-file" type="file" accept="image/*" style="display:none;" onchange="handleDepositScreenshotPick(event)" />
              <span id="deposit-file-name-label" class="deposit-file-name">No file chosen</span>
            </div>
            <div id="deposit-ss-preview-wrap"></div>
          </div>
          <p class="deposit-min-note">Minimum deposit amount: &#8377;${n}</p>
        </div>

        <button type="button" id="submit-deposit-btn" class="deposit-submit-btn ripple-trigger" onclick="submitDepositRequest()">Submit for Approval</button>
      `,{depositSheet:!0})},window.submitDepositRequest=async function(){if(!N.user||!N.profile)return;if(N.profile.banned){closeModal(),$(!0);return}let e=N.paymentSettings||M,t=Math.max(30,Number(e.minDeposit)||30),n=Math.min(1e5,Number(e.maxDeposit)||1e4),r=Number(document.getElementById(`deposit-amount-inp`)?.value),i=(document.getElementById(`deposit-sender-upi`)?.value||``).trim().slice(0,64),a=(document.getElementById(`deposit-utr-ref`)?.value||``).trim().replace(/[^a-zA-Z0-9_-]/g,``).slice(0,32),o=N.pendingDepositScreenshot||``;if(!Number.isFinite(r)||r<t||r>n){q(`Minimum deposit amount ₹${t} hai (₹${t} - ₹${n})`);return}if(i.length<4){q(`Valid UPI ID enter karein (e.g. 9876543210@ybl)`);return}if(a.length<6){q(`Valid UTR / Reference number enter karein (min 6 chars)`);return}if(!o||o.length<10){q(`PhonePe Payment Screenshot upload karna zaroori hai!`);return}let s=document.getElementById(`submit-deposit-btn`);s&&(s.disabled=!0,s.textContent=`Submitting...`);try{let e=c(O,`users`,N.user.uid),t=await l(e).catch(()=>m(e));if(!t.exists()){q(`Player profile not found. Please re-login.`),s&&(s.disabled=!1,s.textContent=`Submit for Approval`);return}let n=t.data();if(n.banned){N.profile=n,Pt(),W(),closeModal(),$(!0);return}let u={userId:N.user.uid,userName:(n.name||N.profile.name||`PLAYER`).slice(0,24),ffUid:String(n.ffUid||N.profile.ffUid||`123456789`).slice(0,20),amount:r,paymentApp:`PhonePe`,utrNumber:a,screenshotData:o,status:`pending`,createdAt:E(),updatedAt:E()};i&&(u.senderUpi=i),await y(p(O,`deposit_requests`),u),N.pendingDepositScreenshot=``,closeModal(),q(`₹${r} PhonePe deposit request (UTR: ${a}) submit ho gaya!`)}catch(e){j(e,A.CREATE,`deposit_requests`),q(`Deposit submit nahi ho paya. Account banned ho to deposit allowed nahi hai.`),s&&(s.disabled=!1,s.textContent=`Submit for Approval`)}},window.updateWithdrawFieldLabels=function(){let e=document.getElementById(`wd-upi-label`),t=document.getElementById(`wd-upi`);e&&t&&(e.textContent=`PhonePe UPI ID / PhonePe Number`,t.placeholder=`9876543210@ybl or 9876543210`)},window.openSavedWithdrawDetailsModal=function(){if(!N.user||!N.profile){openLoginModal();return}let e=Dt();K(`
        <div class="modal-icon-circle">&#128179;</div>
        <h3 class="modal-title">PHONEPE WITHDRAW DETAILS</h3>
        <p class="modal-subtitle">Save or update your PhonePe details for fast payouts.</p>
        <div class="modal-input-group">
          <label class="modal-input-label" for="wd-method">Payout Method</label>
          <input id="wd-method" class="modal-input" type="text" value="PhonePe" readonly />
        </div>
        <div class="modal-input-group">
          <label class="modal-input-label" for="wd-ff-name">Free Fire Name (FF Name)</label>
          <input id="wd-ff-name" class="modal-input" type="text" maxlength="24" value="${U(e.ffName||N.profile.name)}" placeholder="In-game FF Name" />
        </div>
        <div class="modal-input-group">
          <label class="modal-input-label" for="wd-ff-uid">Free Fire UID (FF UID)</label>
          <input id="wd-ff-uid" class="modal-input font-num" type="text" inputmode="numeric" maxlength="20" value="${U(e.ffUid||N.profile.ffUid||``)}" placeholder="e.g. 1234567890" />
        </div>
        <div class="modal-input-group">
          <label class="modal-input-label" for="wd-holder">Account Holder Name</label>
          <input id="wd-holder" class="modal-input" type="text" maxlength="40" value="${U(e.accountHolder||N.profile.name)}" placeholder="Full name on PhonePe" />
        </div>
        <div class="modal-input-group">
          <label class="modal-input-label" id="wd-upi-label" for="wd-upi">PhonePe UPI ID / PhonePe Number</label>
          <input id="wd-upi" class="modal-input" type="text" maxlength="64" value="${U(e.upiId||``)}" placeholder="9876543210@ybl or 9876543210" />
        </div>
        <div class="modal-input-group">
          <label class="modal-input-label" for="wd-phone">Contact Mobile Number</label>
          <input id="wd-phone" class="modal-input font-num" type="tel" maxlength="20" value="${U(e.phoneNumber||N.profile.phone||``)}" placeholder="10-digit mobile number" />
        </div>
        <div class="modal-btn-row">
          <button type="button" class="secondary-btn ripple-trigger" onclick="closeModal()">Cancel</button>
          <button type="button" class="join-btn ripple-trigger" onclick="saveWithdrawDefaultsOnly()">Save PhonePe</button>
        </div>
      `),updateWithdrawFieldLabels()},window.saveWithdrawDefaultsOnly=function(){let e=(document.getElementById(`wd-ff-name`)?.value||N.profile?.name||``).trim().slice(0,24),t=(document.getElementById(`wd-ff-uid`)?.value||N.profile?.ffUid||``).trim().replace(/\s+/g,``).slice(0,20),n=(document.getElementById(`wd-holder`)?.value||``).trim().slice(0,40),r=(document.getElementById(`wd-upi`)?.value||``).trim().slice(0,64),i=(document.getElementById(`wd-phone`)?.value||``).trim().slice(0,20);e.length<2?q(`Enter valid Free Fire Name`):/^[0-9]{5,20}$/.test(t)?n.length<2?q(`Enter valid Account Holder Name`):r.length<5||!r.includes(`@`)&&!/^[0-9]{10}$/.test(r)?q(`Enter valid PhonePe UPI ID (e.g. 9876543210@ybl) or 10-digit PhonePe number`):i.replace(/[^0-9]/g,``).length<10?q(`Enter valid 10-digit Contact Number`):(Ot({paymentMethod:`PhonePe`,ffName:e,ffUid:t,accountHolder:n,upiId:r,phoneNumber:i}),closeModal(),q(`PhonePe withdraw details updated!`)):q(`Enter valid Free Fire UID (5-20 digits)`)},window.syncWithdrawQuickButtons=function(e,t){let n=Math.floor(Number(e)||0),r=Number.isFinite(Number(t))?Math.floor(Number(t)):Math.floor(Number(document.getElementById(`wd-amt`)?.dataset?.maxAllowed||0));document.querySelectorAll(`.wd-chip-btn`).forEach(e=>{let t=e.dataset.chipType,i=Number(e.dataset.chipAmt||0),a=t===`max`?r>0&&n===r&&![50,100,500].includes(n):n>0&&n===i;e.classList.toggle(`active`,a)})},window.setWithdrawQuickAmt=function(e,t){let n=document.getElementById(`wd-amt`),r=Math.max(0,Math.floor(Number(e)||0));n&&(n.value=r),document.querySelectorAll(`.wd-chip-btn`).forEach(e=>e.classList.remove(`active`)),t&&t.classList.add(`active`)},window.openWithdrawModal=function(){if(!N.user||!N.profile){openLoginModal();return}if(N.profile.banned){$(!0);return}let e=wt(N.profile),t=N.withdrawals.filter(e=>e.status===`pending`&&e.coinsDeducted!==!0).reduce((e,t)=>e+Number(t.amount||0),0),n=N.withdrawals.filter(e=>e.status===`pending`&&e.coinsDeducted===!0).reduce((e,t)=>e+Number(t.amount||0),0),r=Math.max(0,e-t),i=N.paymentSettings||M,a=Math.max(50,Number(i.minWithdraw)||50),o=Math.max(a,Number(i.maxWithdraw)||5e3),s=Dt(),c=Math.min(r,o),l=a;K(`
        <div class="deposit-sheet-topbar">
          <button type="button" class="deposit-back-btn" aria-label="Back" onclick="closeModal()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <h3 class="deposit-sheet-title">WITHDRAW TO PHONEPE</h3>
          <span aria-hidden="true"></span>
        </div>
        <p class="wd-sheet-subtitle">
          Withdrawable: &#8377;${r}<span class="wd-sheet-sep">||</span>${U(String(i.withdrawTime||`15-30 Mins`).replace(/\s*\(0%\s*Fee\)/i,``).trim()||`15-30 Mins`)}<span class="wd-sheet-sep">||</span>0% Fee
        </p>

        <div class="wd-coins-card">
          <div class="wd-coins-left">
            <span class="wd-wallet-glyph" aria-hidden="true">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path d="M19 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h14a2 2 0 0 0 2-2v-3h-5a3 3 0 0 1 0-6h5V7zM5 5h12v2H5a1 1 0 0 1 0-2zm11 8a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"/></svg>
            </span>
            <div>
              <div class="wd-coins-label">Winning Coins:</div>
              <div class="wd-coins-val font-num">&#8377;${e}</div>
            </div>
          </div>
          <div class="wd-coins-range font-num">Min &#8377;${a} - Max &#8377;${o}</div>
        </div>

        ${t>0?`<div class="wd-pending-banner">Pending Withdrawals Locked: &#8377;${t}</div>`:``}
        ${n>0?`<div class="wd-pending-banner">Pending Request in Review: &#8377;${n} (Refunded if rejected)</div>`:``}

        <div class="wd-field-group">
          <label class="wd-field-label">Withdraw Method</label>
          <div class="wd-method-pill">
            <div class="wd-method-left">
              <span class="wd-phonepe-badge" aria-hidden="true">&#2346;&#2375;</span>
              <span class="wd-phonepe-name">PhonePe</span>
            </div>
            <span class="wd-method-check" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </span>
          </div>
          <input id="wd-method" type="hidden" value="PhonePe" />
        </div>

        <div class="wd-field-group">
          <label class="wd-field-label" for="wd-ff-name">FF Name</label>
          <input id="wd-ff-name" class="wd-field-input" type="text" maxlength="24" value="${U(s.ffName||N.profile.name||``)}" placeholder="Enter FF Name" />
        </div>

        <div class="wd-field-group">
          <label class="wd-field-label" for="wd-ff-uid">FF UID</label>
          <input id="wd-ff-uid" class="wd-field-input font-num" type="text" inputmode="numeric" maxlength="20" value="${U(s.ffUid||N.profile.ffUid||``)}" placeholder="00000000" />
        </div>

        <div class="wd-field-group">
          <label class="wd-field-label" for="wd-holder">Account Holder Name</label>
          <input id="wd-holder" class="wd-field-input" type="text" maxlength="40" value="${U(s.accountHolder||``)}" placeholder="Enter name" />
        </div>

        <div class="wd-field-group">
          <label class="wd-field-label" id="wd-upi-label" for="wd-upi">PhonePe UPI / Number</label>
          <input id="wd-upi" class="wd-field-input" type="text" maxlength="64" value="${U(s.upiId||``)}" placeholder="9876543210@ybl" />
        </div>

        <div class="wd-field-group">
          <label class="wd-field-label" for="wd-phone">Contact Number</label>
          <input id="wd-phone" class="wd-field-input font-num" type="tel" maxlength="20" value="${U(s.phoneNumber||N.profile.phone||``)}" placeholder="10-digit mobile number" />
        </div>

        <div class="wd-field-group" style="margin-bottom:0;">
          <label class="wd-field-label" for="wd-amt">Amount</label>
          <div class="wd-amt-wrap">
            <span class="wd-amt-prefix" aria-hidden="true">&#8377;</span>
            <input id="wd-amt" class="wd-field-input font-num" type="number" min="${a}" max="${Math.max(a,c)}" value="${l}" data-max-allowed="${c}" oninput="syncWithdrawQuickButtons(this.value)" />
          </div>
        </div>

        <div class="wd-chip-row">
          <button type="button" class="wd-chip-btn active" data-chip-type="fixed" data-chip-amt="50" onclick="setWithdrawQuickAmt(50, this)">&#8377;50</button>
          <button type="button" class="wd-chip-btn" data-chip-type="fixed" data-chip-amt="100" onclick="setWithdrawQuickAmt(100, this)">&#8377;100</button>
          <button type="button" class="wd-chip-btn" data-chip-type="fixed" data-chip-amt="500" onclick="setWithdrawQuickAmt(500, this)">&#8377;500</button>
          <button type="button" class="wd-chip-btn" data-chip-type="max" data-chip-amt="${c}" onclick="setWithdrawQuickAmt(${c}, this)">MAX</button>
        </div>

        <div class="wd-min-info">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4C1D95" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          <span>Min &#8377;${a}</span>
        </div>

        <button type="button" id="wd-submit-btn" class="wd-submit-btn ripple-trigger" onclick="submitWithdrawal()">Submit Request</button>
      `,{depositSheet:!0})},window.submitWithdrawal=async function(){if(!N.user||!N.profile)return;let e=N.paymentSettings||M,t=Math.max(50,Number(e.minWithdraw)||50),n=Math.max(t,Number(e.maxWithdraw)||5e3),r=`PhonePe`,i=(document.getElementById(`wd-ff-name`)?.value||N.profile.name||``).trim().slice(0,24),a=(document.getElementById(`wd-ff-uid`)?.value||N.profile.ffUid||``).trim().replace(/\s+/g,``).slice(0,20),o=(document.getElementById(`wd-holder`)?.value||``).trim().slice(0,40),s=(document.getElementById(`wd-upi`)?.value||``).trim().slice(0,64),u=(document.getElementById(`wd-phone`)?.value||``).trim().slice(0,20),d=B(Number(document.getElementById(`wd-amt`)?.value));if(i.length<2){q(`Enter valid Free Fire Name (FF Name)`);return}if(!/^[0-9]{5,20}$/.test(a)){q(`Enter valid Free Fire UID (5-20 digits)`);return}if(o.length<2){q(`Enter valid Account Holder Name`);return}if(!s||s.length<5){q(`Enter valid PhonePe UPI ID or 10-digit PhonePe number`);return}if(!s.includes(`@`)&&!/^[0-9]{10}$/.test(s)){q(`Enter valid PhonePe UPI ID (e.g. 9876543210@ybl) or 10-digit PhonePe number`);return}if(u.replace(/[^0-9]/g,``).length<10){q(`Enter valid 10-digit Contact Number`);return}if(!d||d<t||d>n){q(`Minimum withdrawal amount ₹${t} hai (₹${t} - ₹${n})`);return}let f=document.getElementById(`wd-submit-btn`);f&&(f.disabled=!0,f.textContent=`Submitting...`);try{let e=c(O,`users`,N.user.uid),t=await l(e).catch(()=>m(e));if(!t.exists()){q(`Player profile not found. Please re-login.`);return}let n=t.data();if(n.banned){q(`Account suspended by Admin.`);return}let f=B(Number(n.walletBalance||0)),h=B(wt(n)),g=N.withdrawals.filter(e=>e.status===`pending`&&e.coinsDeducted!==!0).reduce((e,t)=>e+Number(t.amount||0),0),_=B(Math.max(0,h-g));if(d>_||d>f){q(`Sirf Winning Coins (₹${_}) hi withdraw ho sakte hain! Deposit coins match khelne ke liye hain.`);return}let y=B(f-d),b=B(h-d);Ot({paymentMethod:r,ffName:i,ffUid:a,accountHolder:o,upiId:s,phoneNumber:u});let x=c(p(O,`withdrawals`)),S=v(O);S.update(e,{walletBalance:y,winningBalance:b,updatedAt:E()}),S.set(x,{userId:N.user.uid,userName:i,ffUid:a,paymentMethod:r,accountHolder:o,phoneNumber:u,upiId:s,amount:d,coinsDeducted:!0,status:`pending`,createdAt:E(),updatedAt:E()}),await S.commit(),closeModal(),q(`₹${d} wallet se minus ho gaye · PhonePe withdraw request Admin ko bhej di gayi!`)}catch(e){j(e,A.WRITE,`withdrawals`),q(`Could not submit withdrawal. Remember: only Winning Coins can be withdrawn.`)}finally{f&&(f.disabled=!1,f.textContent=`Submit Request`)}};function Pt(){let e=Se();F(`profile-player-name`,e),F(`profile-verified-line`,e),F(`profile-ff-uid`,e),F(`profile-phone-row`,e),F(`profile-rank-badge`,e),F(`stat-matches`,e),F(`stat-wins`,e),F(`stat-kills`,e),F(`profile-refer-code-text`,e);let t=N.profile;document.getElementById(`profile-player-name`).textContent=t?t.name:`GUEST PLAYER`,document.getElementById(`profile-ff-uid`).textContent=t?t.ffUid:`123456789`,document.getElementById(`profile-phone-row`).textContent=t?`${t.email||t.phone||`Verified Account`}`:`Sign in to sync profile & wallet`;let n=document.getElementById(`profile-verified-line`);n&&(t?.banned?(n.textContent=`Account Banned by Admin · Actions Blocked`,n.style.color=`#DC2626`):(n.textContent=t?`Verified · Won ₹${t.totalWinnings||0}`:`Guest Session · Sign In to Sync`,n.style.color=t?`#059669`:`#4B5563`));let r=document.getElementById(`profile-rank-badge`);r&&(r.textContent=`${t?.rank||`DIAMOND`} TIER`),document.getElementById(`stat-matches`).textContent=t?t.matches:0,document.getElementById(`stat-wins`).textContent=t?t.wins:0,document.getElementById(`stat-kills`).textContent=t?t.kills:0;let i=document.getElementById(`profile-ign-preview`);i&&(i.innerHTML=t?`${U(t.name)} &rsaquo;`:`Sign in &rsaquo;`),jt()}window.copyUid=function(){let e=N.profile?.ffUid||`123456789`;navigator.clipboard&&navigator.clipboard.writeText(e).catch(()=>{}),q(`FF UID ${e} copied`)},window.openAuthOrProfile=function(){N.user?switchTab(`profile`):openLoginModal()},window.handleAuthButtonClick=async function(){N.user?(await h(k),q(`Signed out`)):openLoginModal()},window.openLoginModal=function(e=`login`){let t=e!==`signup`;K(`
        <div id="auth-main-shell">
          <button type="button" class="auth-close-x" aria-label="Close" onclick="closeModal()">&times;</button>
          <div class="auth-logo-box" aria-hidden="true">
            <img src="/assets/aistudio/image_c46b053b_705aef50.jpg" alt="FF Battle Zone" referrerpolicy="no-referrer" />
          </div>
          <h3 class="auth-title" id="auth-modal-heading">PLAYER ACCOUNT</h3>
          <p class="auth-subtitle" id="auth-modal-subtitle">${t?`Sign in to continue`:`Create your account to continue`}</p>

          <!-- LOGIN VIEW -->
          <div id="auth-panel-login" style="display:${t?`block`:`none`};">
            <div class="auth-form-stack">
              <input id="login-identifier" class="auth-input" type="text" placeholder="Gmail Address" autocomplete="username" oninput="refreshUserLoginSecurityUi()" />
              <div class="auth-input-wrap">
                <input id="login-password" class="auth-input has-right-toggle" type="password" placeholder="Password" autocomplete="current-password" />
                <button type="button" class="auth-pw-eye" data-icon="eye" aria-label="Toggle password visibility" onclick="togglePasswordField('login-password', this)">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
                    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
              <div class="auth-forgot-row">
                <button type="button" class="auth-forgot-btn" onclick="sendResetForLogin()">Forgot Password?</button>
              </div>
              <div id="user-login-security-box" class="auth-security-box"></div>
              <button type="button" id="login-submit-btn" class="auth-primary-btn ripple-trigger" onclick="loginWithEmailOrMobile()">Login Now</button>
            </div>
            <div class="auth-switch-footer">
              <span>New Player?</span>
              <button type="button" class="auth-switch-btn underline" onclick="switchAuthModalTab('signup')">Create Account</button>
            </div>
          </div>

          <!-- SIGN UP VIEW -->
          <div id="auth-panel-signup" style="display:${t?`none`:`block`};">
            <div class="auth-form-stack">
              <div class="auth-input-wrap">
                <span class="auth-input-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </span>
                <input id="reg-email" class="auth-input has-left-icon" type="email" maxlength="120" placeholder="Gmail Address" autocomplete="email" />
              </div>
              <div class="auth-input-wrap">
                <span class="auth-input-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
                  </svg>
                </span>
                <input id="reg-phone" class="auth-input has-left-icon font-num" type="tel" maxlength="20" placeholder="Mobile Number" autocomplete="tel" />
              </div>
              <div class="auth-input-wrap">
                <span class="auth-input-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"/>
                  </svg>
                </span>
                <input id="reg-password" class="auth-input has-left-icon has-right-toggle" type="password" minlength="6" placeholder="Password" autocomplete="new-password" />
                <button type="button" class="auth-pw-show" onclick="togglePasswordField('reg-password', this)">Show</button>
              </div>
              <div class="auth-input-wrap">
                <span class="auth-input-icon" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 12 20 22 4 22 4 12"/>
                    <rect x="2" y="7" width="20" height="5"/>
                    <line x1="12" y1="22" x2="12" y2="7"/>
                    <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/>
                    <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>
                  </svg>
                </span>
                <input id="reg-refer-code" class="auth-input has-left-icon" type="text" maxlength="16" placeholder="Refer Code (Optional)" style="text-transform:uppercase;" />
              </div>
              <div class="auth-signup-bonus-note">
                Signup Bonus <strong>&#8377;5</strong> turant milega!
              </div>

              <div id="auth-legal-box" class="auth-legal-box">
                <label class="auth-legal-check-row" for="reg-accept-terms">
                  <input id="reg-accept-terms" type="checkbox" onchange="updateSignupTermsUi()" />
                  <span>
                    I accept the
                    <button type="button" class="auth-legal-inline-link" onclick="event.preventDefault(); event.stopPropagation(); openAuthLegalView('terms')">Terms &amp; Conditions</button>
                    and
                    <button type="button" class="auth-legal-inline-link" onclick="event.preventDefault(); event.stopPropagation(); openAuthLegalView('privacy')">Privacy Policy</button>
                  </span>
                </label>
                <div class="auth-legal-links-bar">
                  <button type="button" class="auth-legal-pill-link" onclick="openAuthLegalView('terms')">Terms &amp; Condition &rsaquo;</button>
                  <button type="button" class="auth-legal-pill-link" onclick="openAuthLegalView('privacy')">Privacy Policy &rsaquo;</button>
                </div>
              </div>

              <button type="button" id="signup-submit-btn" class="auth-primary-btn signup-compact is-terms-locked ripple-trigger" onclick="signUpWithDetails()">Create Account</button>
            </div>
            <div class="auth-switch-footer">
              <span>Already have an account?</span>
              <button type="button" class="auth-switch-btn" onclick="switchAuthModalTab('login')">Login</button>
            </div>
          </div>
        </div>

        <!-- TERMS & PRIVACY READER VIEW -->
        <div id="auth-legal-panel" style="display:none;"></div>
      `,{authMode:!0}),refreshUserLoginSecurityUi()},window.updateSignupTermsUi=function(){let e=!!document.getElementById(`reg-accept-terms`)?.checked,t=document.getElementById(`signup-submit-btn`),n=document.getElementById(`auth-legal-box`);t&&t.classList.toggle(`is-terms-locked`,!e),e&&n&&n.classList.remove(`error-shake`)},window.openAuthLegalView=function(e){let t=document.getElementById(`auth-main-shell`),n=document.getElementById(`auth-legal-panel`);if(!t||!n)return;let r=e===`terms`;n.innerHTML=`
        <div class="auth-legal-reader">
          <div class="auth-legal-topbar">
            <button type="button" class="auth-legal-back" aria-label="Back" onclick="closeAuthLegalView()">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
            </button>
            <h4 class="auth-legal-topbar-title">${r?`Terms & Condition`:`Privacy Policy`}</h4>
          </div>
          <div class="auth-legal-body">
            ${r?`
          <h4 class="auth-legal-heading">TERMS AND<br/>CONDITION</h4>
          <p class="auth-legal-item">1 . If any Match is cancelled due to any reason from our side, then users will get their match fee refunded in their account.</p>
          <p class="auth-legal-item">2. User can not cancel their entry once joined any paid match.</p>
          <p class="auth-legal-item">3. if you are failed to enter the match before the given match start time, then you will not be eligible for a refund.</p>
          <p class="auth-legal-item">4. If you are found using any kind of hack or team up technique then your account will be blocked and you will not get any kind of withdrawal or refund.</p>
          <p class="auth-legal-item">5. USING MULTIPLE ID ON OUR APP IS PROHIBITED. FOUND USING MULTIPLE ID THEN WE WILL BAN YOUR ID FROM OUR APP.</p>
        `:`
          <p class="auth-legal-item">FF BATTLE ZONE Reserves right to cancel any match at anytime without any reason.</p>
          <p class="auth-legal-item">By participating in FF BATTLE ZONE Matches, you accept and agree that you are above 18 years in age.</p>
          <p class="auth-legal-item">In case the investigators or spectators find any suspicious player in the gameplay, FF BATTLE ZONE reserves the right to disqualify, suspend or put the doer's account on hold and also cancel their winning prizes or amount.</p>
          <p class="auth-legal-item">IF WE FOUND USING MULTIPLE ID THEN YOU WILL BE BANNED FROM OUR APP.</p>
          <p class="auth-legal-item">In case of any technical glitch, the match may get cancelled and in such cases the entry fees will be refunded to the participants or re-match may take place.</p>
          <p class="auth-legal-item">In case any player fails to submit correct details while participating in any match then the reward/prize amount will be cancelled for that player and no refund will be processed.</p>
          <p class="auth-legal-item">Players are not allowed to use any Mod or Hack in the Gameplay. If anyone is found suspicious, immediate action will be taken, the account will be suspended, all the pending withdrawals will be cancelled and wallet balance will become useless.</p>
          <p class="auth-legal-item">Mis-using any in-game glitches or errors will result in disqualification of that player from the match and no reward for the same match will be considered.</p>
          <p class="auth-legal-item">Do not use any Emulator to Play in non-emulator matches. Such players will be kicked and if remains un-kicked then they may not get the match rewards/prizes.</p>
        `}
          </div>
          <div class="auth-legal-actions">
            <button type="button" class="auth-primary-btn ripple-trigger" onclick="acceptAuthLegalAndBack()">Accept &amp; Back to Create Account</button>
            <button type="button" class="secondary-btn ripple-trigger" style="width:100%;" onclick="closeAuthLegalView()">Back</button>
          </div>
        </div>
      `,t.style.display=`none`,n.style.display=`block`},window.closeAuthLegalView=function(){let e=document.getElementById(`auth-main-shell`),t=document.getElementById(`auth-legal-panel`);t&&(t.style.display=`none`),e&&(e.style.display=`block`)},window.acceptAuthLegalAndBack=function(){let e=document.getElementById(`reg-accept-terms`);e&&(e.checked=!0,updateSignupTermsUi()),closeAuthLegalView()},window.switchAuthModalTab=function(e){let t=document.getElementById(`auth-panel-login`),n=document.getElementById(`auth-panel-signup`),r=document.getElementById(`auth-modal-subtitle`);if(!t||!n)return;let i=e===`login`;t.style.display=i?`block`:`none`,n.style.display=i?`none`:`block`,r&&(r.textContent=i?`Sign in to continue`:`Create your account to continue`)},window.togglePasswordField=function(e,t){let n=document.getElementById(e);if(!n)return;let r=n.type===`password`;n.type=r?`text`:`password`,t&&(t.dataset.icon===`eye`?t.innerHTML=r?`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`:t.textContent=r?`Hide`:`Show`)},window.toggleOtpQuickBox=function(){let e=document.getElementById(`otp-quick-box`);e&&(e.style.display=e.style.display===`none`?`block`:`none`)},window.signUpWithDetails=async function(){let e=(document.getElementById(`reg-email`)?.value||``).trim().toLowerCase(),n=(document.getElementById(`reg-phone`)?.value||``).trim(),i=document.getElementById(`reg-password`)?.value||``,o=(document.getElementById(`reg-refer-code`)?.value||``).trim().toUpperCase().replace(/[^A-Z0-9]/g,``),s=!!document.getElementById(`reg-accept-terms`)?.checked;if(!e||!e.includes(`@`)||e.length<5||e.length>120){q(`Valid Gmail address enter karein (e.g. player@gmail.com)`);return}let{key:l,formatted:u}=Xe(n);if(l.length<10||l.length>15){q(`Valid 10-digit Mobile Number enter karein`);return}if(i.length<6){q(`Password kam se kam 6 characters ka rakhein`);return}if(o&&!/^[A-Z0-9]{4,16}$/.test(o)){q(`Valid Refer Code enter karein ya box khali chhodein`);return}if(!s){document.getElementById(`auth-legal-box`)?.classList.add(`error-shake`),q(`Account create karne ke liye Terms & Conditions aur Privacy Policy par tick karein!`),setTimeout(()=>document.getElementById(`auth-legal-box`)?.classList.remove(`error-shake`),800);return}let d=document.getElementById(`signup-submit-btn`);d&&(d.disabled=!0,d.textContent=`Creating...`);let f=null;if(o)try{let e=await m(c(O,`refer_codes`,o));if(!e.exists()){q(`Invalid Refer Code! Sahi code dalein ya box khali chhodein.`),d&&(d.disabled=!1,d.textContent=`Create Account`);return}let t=e.data();f={code:String(t.code||o),uid:String(t.uid||``),name:String(t.name||`PLAYER`).slice(0,24)}}catch{q(`Refer Code verify nahi ho paya. Dobara try karein.`),d&&(d.disabled=!1,d.textContent=`Create Account`);return}Je=!0;try{let n=await t(k,e,i),o=n.user.uid;f&&f.uid===o&&(f=null);let s=e.split(`@`)[0].replace(/[^a-zA-Z0-9 _-]/g,` `).trim(),g=(s.length>=2?s:`PRO PLAYER`).toUpperCase().slice(0,24),_=Array.from(o).reduce((e,t)=>(e*31+t.charCodeAt(0))%899999999,123456),y=String(1e8+_),b=c(O,`phone_registry`,l),x=await m(b);if(x.exists()&&x.data().uid!==o){Je=!1,await n.user.delete().catch(()=>h(k)),q(`Yeh mobile number pehle se kisi aur account se linked hai!`),d&&(d.disabled=!1,d.textContent=`Create Account`);return}let S=await et(e,l,i),C=await nt(g,o),w=5+(f?3:0),ee={uid:o,name:g,ffUid:y,phone:u.slice(0,20),email:e.slice(0,120),walletBalance:w,winningBalance:0,bonusBalance:w,totalWinnings:0,totalAdded:0,referCode:C,referralBonusEarned:0,referralCount:0,rank:`DIAMOND`,matches:0,wins:0,kills:0,banned:!1,createdAt:E(),updatedAt:E()};f&&(ee.referredBy=f.uid,ee.referredByCode=f.code);let T=v(O);T.set(c(O,`users`,o),ee),T.set(c(O,`leaderboard`,o),{uid:o,name:g,ffUid:y,rank:`DIAMOND`,matches:0,wins:0,kills:0,totalWinnings:0,updatedAt:E()}),T.set(b,{uid:o,phone:u.slice(0,20),createdAt:E()}),T.set(c(O,`phone_login`,l),{uid:o,cipher:S.cipher,iv:S.iv,updatedAt:E()}),T.set(c(O,`refer_codes`,C),{code:C,uid:o,name:g,createdAt:E()}),T.set(c(p(O,`transactions`)),{userId:o,title:`Signup Bonus ₹5 Received`,type:`credit`,category:`bonus`,amount:5,status:`completed`,referenceId:`SIGNUP-BONUS-${o.slice(0,24)}`,createdAt:E()}),f&&(T.set(c(O,`referrals`,o),{referrerUid:f.uid,referrerName:f.name,referrerCode:f.code,referredUid:o,referredName:g,referredEmail:e.slice(0,120),referredSignupBonus:3,referrerBonusAmount:3,hasDeposited:!1,referrerBonusStatus:`pending`,createdAt:E(),updatedAt:E()}),T.set(c(p(O,`transactions`)),{userId:o,title:`Refer Signup Bonus ₹3 (${f.code})`.slice(0,80),type:`credit`,category:`bonus`,amount:3,status:`completed`,referenceId:`REF-SIGNUP-${f.code}`.slice(0,128),createdAt:E()})),await T.commit(),a(n.user,{displayName:g}).catch(()=>{}),r(n.user).catch(()=>{}),Je=!1,lt(o),closeModal(),q(f?`Welcome ${g}! ₹8 Bonus (₹5 Signup + ₹3 Refer Bonus) Wallet me add ho gaya!`:`Welcome ${g}! ₹5 Signup Bonus aapke Bonus Wallet me add ho gaya!`)}catch(e){Je=!1,console.error(e),e.code===`auth/operation-not-allowed`?q(`Firebase Console -> Authentication -> Sign-in method mein Email/Password enable karein.`):e.code===`auth/email-already-in-use`?q(`Yeh Gmail pehle se registered hai. Login par tap karke sign in karein.`):q(e.message||`Sign Up failed`)}finally{d&&(d.disabled=!1,d.textContent=`Create Account`)}};var Ft=`ffbz_user_login_security_v1`,It=[30,300,1800,3600,86400],Lt=null;function Rt(){try{let e=localStorage.getItem(Ft),t=e?JSON.parse(e):null;if(t&&typeof t==`object`&&t.records&&typeof t.records==`object`)return{records:t.records,lastLockedKey:String(t.lastLockedKey||``)}}catch{}return{records:{},lastLockedKey:``}}function zt(e){try{localStorage.setItem(Ft,JSON.stringify(e))}catch{}}function Bt(e){let t=String(e||``).trim();if(!t)return``;if(t.includes(`@`))return t.toLowerCase();let{key:n}=Xe(t);return n||t.toLowerCase()}function Vt(e){if(!e)return{failedAttempts:0,lockStage:0,lockedUntil:0};let t=Rt().records[e];return!t||typeof t!=`object`?{failedAttempts:0,lockStage:0,lockedUntil:0}:{failedAttempts:Math.max(0,Number(t.failedAttempts||0)),lockStage:Math.max(0,Number(t.lockStage||0)),lockedUntil:Math.max(0,Number(t.lockedUntil||0))}}function Ht(e){let t=Math.max(0,Math.ceil(e/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60,a=e=>String(e).padStart(2,`0`);return n>0?`${a(n)}:${a(r)}:${a(i)}`:`${a(r)}:${a(i)}`}function Ut(e){return e<60?`${e} second`:e<3600?`${Math.round(e/60)} minute`:`${Math.round(e/3600)} ghanta`}function Wt(e){if(!e)return null;let t=Rt(),n=Vt(e),r=Date.now();if(n.lockedUntil>r)return n;let i;if(n.lockStage>=1){let e=Math.min(It.length,n.lockStage+1);i={failedAttempts:0,lockStage:e,lockedUntil:r+It[e-1]*1e3}}else{let e=n.failedAttempts+1;i=e>=5?{failedAttempts:0,lockStage:1,lockedUntil:r+It[0]*1e3}:{failedAttempts:e,lockStage:0,lockedUntil:0}}return t.records[e]=i,i.lockedUntil>r&&(t.lastLockedKey=e),zt(t),i}function Gt(e){if(!e)return;let t=Rt();delete t.records[e],t.lastLockedKey===e&&(t.lastLockedKey=``),zt(t)}function Kt(){Lt&&=(clearInterval(Lt),null)}window.refreshUserLoginSecurityUi=function(){let e=document.getElementById(`user-login-security-box`),t=document.getElementById(`login-submit-btn`),n=document.getElementById(`login-identifier`);if(!e||!t||!n){Kt();return}let r=Bt(n.value),i=Rt(),a=Vt(r||(i.lastLockedKey&&Vt(i.lastLockedKey).lockedUntil>Date.now()?i.lastLockedKey:``)),o=Date.now(),s=Math.max(0,a.lockedUntil-o);if(s>0){let n=Ht(s),r=It[Math.min(It.length-1,Math.max(0,a.lockStage-1))];e.className=`auth-security-box is-locked`,e.innerHTML=`
          <div class="auth-security-title">
            <span>Account Locked (Level ${a.lockStage}/5)</span>
            <span class="auth-security-timer">${n}</span>
          </div>
          <div class="auth-security-sub">
            Galat password ki wajah se ${Ut(r)} ka lock laga hai. Timer khatam hone ke baad hi login ho payega.
          </div>
        `,t.disabled=!0,t.textContent=`Locked (${n})`,Lt||=setInterval(()=>{refreshUserLoginSecurityUi()},1e3)}else if(Kt(),t.textContent.startsWith(`Locked`)&&(t.disabled=!1,t.textContent=`Login Now`),a.lockStage>=1){let t=It[Math.min(It.length-1,a.lockStage)];e.className=`auth-security-box is-warn`,e.innerHTML=`
          <div><strong>1 chance bacha hai!</strong> Agla galat password dalne par <strong>${Ut(t)}</strong> ka lock lag jayega.</div>
        `}else if(a.failedAttempts>0){let t=Math.max(1,5-a.failedAttempts);e.className=`auth-security-box is-warn`,e.innerHTML=`
          <div>Galat password! <strong>${t} / 5 chances bache hain</strong> (5 galat try par 30 second lock).</div>
        `}else e.className=`auth-security-box`,e.innerHTML=``},window.loginWithEmailOrMobile=async function(){let e=(document.getElementById(`login-identifier`)?.value||``).trim(),t=document.getElementById(`login-password`)?.value||``;if(!e||!t){q(`Gmail ya Mobile Number aur Password dono enter karein`);return}let n=Bt(e),r=Vt(n);if(r.lockedUntil>Date.now()){refreshUserLoginSecurityUi(),q(`Account locked hai! ${Ht(r.lockedUntil-Date.now())} baad try karein.`);return}let i=document.getElementById(`login-submit-btn`);i&&(i.disabled=!0,i.textContent=`LOGGING IN...`);let a=!1;try{let r=``;if(e.includes(`@`))r=e.toLowerCase();else{let{key:i}=Xe(e);if(i.length<10){q(`Valid Gmail ya 10-digit Mobile Number enter karein`);return}let o=await m(c(O,`phone_login`,i));if(!o.exists()){a=!0;let e=Wt(n);refreshUserLoginSecurityUi(),e&&e.lockedUntil>Date.now()?q(`5 baar galat details! Account ${Ht(e.lockedUntil-Date.now())} ke liye lock ho gaya.`):q(`Yeh Mobile Number password login ke saath registered nahi hai.`);return}let s=o.data(),l=await tt(s.cipher,s.iv,i,t);if(!l){a=!0;let e=Wt(n);refreshUserLoginSecurityUi(),e&&e.lockedUntil>Date.now()?q(`Account lock ho gaya! ${Ht(e.lockedUntil-Date.now())} baad try karein.`):q(`Mobile Number ya Password galat hai. ${e&&e.lockStage>=1?1:Math.max(1,5-(e?.failedAttempts||0))} chance bache hain.`);return}r=l}await o(k,r,t),Gt(n),Kt(),closeModal(),q(`Login successful! Welcome back.`)}catch(e){if(console.error(e),e.code===`auth/operation-not-allowed`)q(`Firebase Console -> Authentication -> Sign-in method mein Email/Password enable karein.`);else if(e.code===`auth/invalid-credential`||e.code===`auth/wrong-password`||e.code===`auth/user-not-found`||e.code===`auth/invalid-email`||e.code===`auth/too-many-requests`){a=!0;let e=Wt(n);refreshUserLoginSecurityUi(),e&&e.lockedUntil>Date.now()?q(`Account lock ho gaya! ${Ht(e.lockedUntil-Date.now())} baad dobara try karein.`):q(`Gmail/Mobile ya Password galat hai. ${e&&e.lockStage>=1?1:Math.max(1,5-(e?.failedAttempts||0))} chance bache hain.`)}else q(e.message||`Login failed`)}finally{i&&(Vt(n).lockedUntil>Date.now()?refreshUserLoginSecurityUi():(i.disabled=!1,i.textContent=`Login Now`,a&&refreshUserLoginSecurityUi()))}},window.sendResetForLogin=async function(){let e=(document.getElementById(`login-identifier`)?.value||``).trim();if(!e.includes(`@`))q(`Password reset ke liye pehle apna Gmail address upar box mein likhein.`);else try{await n(k,e.toLowerCase()),q(`Password reset link aapke Gmail par bhej diya gaya hai!`)}catch(e){q(e.message||`Could not send reset email`)}},window.loginWithGoogle=async function(){try{await e(k,new u),closeModal(),q(`Signed in with Google!`)}catch(e){console.error(e),q(e.message||`Google Sign-In failed`)}},window.sendMobileOtp=async function(){let e=document.getElementById(`otp-phone`).value.trim();if(!e.startsWith(`+`)||e.length<10)q(`Enter valid number with country code (e.g. +919876543210)`);else try{Re||=new te(k,`recaptcha-container`,{size:`invisible`}),Le=await g(k,e,Re),document.getElementById(`otp-code-wrap`).style.display=`block`;let t=document.getElementById(`otp-action-btn`);t.textContent=`Verify OTP`,t.onclick=qt,q(`OTP sent to `+e)}catch(e){console.error(e),e.code===`auth/operation-not-allowed`?q(`Enable Phone Auth in Firebase Console -> Authentication -> Sign-in method`):q(e.message||`Could not send OTP`)}};async function qt(){let e=document.getElementById(`otp-code`).value.trim();if(!Le||e.length<6)q(`Enter 6-digit OTP`);else try{await Le.confirm(e),closeModal(),q(`Mobile OTP verified!`)}catch{q(`Invalid OTP. Please try again.`)}}window.openEditProfileModal=function(){!N.user||!N.profile?openLoginModal():N.profile.banned?$(!0):K(`
        <div class="modal-icon-circle">&#9998;&#65039;</div>
        <h3 class="modal-title">EDIT PLAYER PROFILE</h3>
        <div class="modal-input-group">
          <label class="modal-input-label" for="edit-name">In-Game Name (2-24 chars)</label>
          <input id="edit-name" class="modal-input" type="text" maxlength="24" value="${U(N.profile.name)}" />
        </div>
        <div class="modal-input-group">
          <label class="modal-input-label" for="edit-ffuid">Free Fire UID (Digits only)</label>
          <input id="edit-ffuid" class="modal-input font-num" type="text" maxlength="20" value="${U(N.profile.ffUid)}" />
        </div>
        <div class="modal-input-group">
          <label class="modal-input-label" for="edit-phone">Mobile Number (One Mobile = One Account)</label>
          <input id="edit-phone" class="modal-input font-num" type="tel" maxlength="20" placeholder="+919876543210" value="${U(N.profile.phone||``)}" />
        </div>
        <div class="modal-btn-row">
          <button type="button" class="secondary-btn ripple-trigger" onclick="closeModal()">Cancel</button>
          <button type="button" class="join-btn ripple-trigger" onclick="saveProfileUpdates()">Save</button>
        </div>
      `)},window.saveProfileUpdates=async function(){if(!N.user||!N.profile)return;let e=document.getElementById(`edit-name`).value.trim().toUpperCase().slice(0,24),t=document.getElementById(`edit-ffuid`).value.trim(),n=document.getElementById(`edit-phone`).value.trim();if(e.length<2)q(`Name must be at least 2 characters`);else if(!/^[0-9]{5,20}$/.test(t))q(`FF UID must be 5-20 digits`);else try{let r=``;if(n){let{key:e,formatted:t}=Xe(n);if(e.length<10||e.length>15){q(`Invalid mobile number`);return}r=t.slice(0,20);let i=c(O,`phone_registry`,e),a=await m(i);if(a.exists()&&a.data().uid!==N.user.uid){q(`This mobile number is already linked to another account!`);return}a.exists()||await f(i,{uid:N.user.uid,phone:r,createdAt:E()})}let i=v(O),a={name:e,ffUid:t,updatedAt:E()};r&&(a.phone=r),i.update(c(O,`users`,N.user.uid),a),i.update(c(O,`leaderboard`,N.user.uid),{name:e,ffUid:t,updatedAt:E()}),await i.commit(),closeModal(),q(`Profile saved to Firestore!`)}catch(e){j(e,A.WRITE,`users/${N.user.uid}`),q(`Failed to update profile`)}},window.openLeaderboardModal=async function(){K(`
        <div class="modal-icon-circle">&#127942;</div>
        <h3 class="modal-title">LEADERBOARD</h3>
        <div style="margin:12px 0;">${Ee(5)}</div>
        <button type="button" class="secondary-btn" onclick="closeModal()">Close</button>
      `);try{K(`
          <div class="modal-icon-circle">&#127942;</div>
          <h3 class="modal-title">LEADERBOARD</h3>
          <div style="margin:12px 0;">${(await b(w(p(O,`leaderboard`),_(`kills`,`desc`),S(10)))).docs.map((e,t)=>{let n=e.data();return`
            <div class="leaderboard-row">
              <div>
                <strong class="font-num" style="color:var(--neon-gold);">#${t+1}</strong>
                <span style="font-weight:600; margin-left:6px;">${n.name}</span>
                <div style="font-size:0.72rem; color:var(--text-secondary);">UID: ${n.ffUid} · Wins: ${n.wins}</div>
              </div>
              <div style="text-align:right;">
                <div class="font-num" style="color:var(--neon-red); font-weight:800;">${n.kills} Kills</div>
                <div class="font-num" style="font-size:0.74rem; color:var(--emerald);">₹${n.totalWinnings}</div>
              </div>
            </div>
          `}).join(``)||`<p class="modal-subtitle">No player stats yet.</p>`}</div>
          <button type="button" class="join-btn ripple-trigger" onclick="closeModal()">Close</button>
        `)}catch(e){j(e,A.LIST,`leaderboard`),K(`<h3 class="modal-title">LEADERBOARD</h3><p class="modal-subtitle">Could not load leaderboard.</p><button type="button" class="join-btn" onclick="closeModal()">Close</button>`)}},window.openResultsModal=async function(e){if(!N.user)openLoginModal();else{K(`
        <div class="modal-icon-circle">&#128247;</div>
        <h3 class="modal-title">MATCH RESULTS</h3>
        <div style="margin:12px 0;">${De(2)}</div>
        <button type="button" class="secondary-btn" onclick="closeModal()">Close</button>
      `);try{let t=(await b(p(O,`results`))).docs.map(e=>e.data());e&&(t=t.filter(t=>t.tournamentId===e)),K(`
          <div class="modal-icon-circle">&#128247;</div>
          <h3 class="modal-title">MATCH RESULTS</h3>
          <div style="margin:12px 0;">${t.map(e=>`
          <div style="background:#F8FAFC; border:1px solid #E5E7EB; border-radius:12px; padding:12px; margin-bottom:12px; text-align:left; color:#000000;">
            <div class="font-num" style="color:#8B5CFF; font-weight:800;">${e.tournamentName}</div>
            <div style="font-size:0.78rem; color:#374151; margin:4px 0 8px;">Winner: <strong>${e.winnerName}</strong> (Bonus ₹${e.winnerBonus})</div>
            ${e.screenshotUrl?`<img src="${U(e.screenshotUrl)}" alt="Result Screenshot" referrerpolicy="no-referrer" style="width:100%; border-radius:8px; max-height:180px; object-fit:cover; margin-bottom:8px;" />`:``}
            ${(e.entries||[]).map(e=>`<div style="display:flex; justify-content:space-between; font-size:0.75rem; padding:3px 0; border-top:1px solid #E5E7EB;"><span>Slot #${e.slotNumber} · ${e.userName} (${e.kills} Kills)</span><span class="font-num" style="color:#059669;">+₹${e.totalPrize}</span></div>`).join(``)}
          </div>
        `).join(``)||`<p class="modal-subtitle">No results published for this match yet.</p>`}</div>
          <button type="button" class="join-btn ripple-trigger" onclick="closeModal()">Close</button>
        `)}catch(e){j(e,A.LIST,`results`),K(`<h3 class="modal-title">MATCH RESULTS</h3><p class="modal-subtitle">Could not load results.</p><button type="button" class="join-btn" onclick="closeModal()">Close</button>`)}}};var Jt=document.getElementById(`modal-backdrop`),Yt=document.getElementById(`modal-card`);function K(e,t={}){Jt.classList.toggle(`auth-mode`,!!(t&&t.authMode)),Jt.classList.toggle(`deposit-sheet-mode`,!!(t&&t.depositSheet)),Yt.innerHTML=e,Jt.classList.add(`open`)}window.closeModal=function(){Kt(),Jt.classList.remove(`open`,`auth-mode`,`deposit-sheet-mode`)},Jt.addEventListener(`click`,e=>{e.target===Jt&&closeModal()}),window.openMatchPlayersModal=async function(e){let t=N.tournaments.find(t=>t.id===e),n=t?t.name:`Tournament Details`,r=t?`${R(t.mode)} · ${t.map} · ${t.matchDate} at ${t.matchTime}`:``;K(`
        <h3 class="modal-title">${U(n)}</h3>
        <p class="modal-subtitle">${U(r)}</p>
        <div class="skel-stats-3" style="margin-top:10px;" aria-hidden="true">
          <div class="skel skel-line" style="height:28px;"></div>
          <div class="skel skel-line" style="height:28px;"></div>
          <div class="skel skel-line" style="height:28px;"></div>
        </div>
        <div class="joined-players-list" style="margin-top:12px;">${Oe(5)}</div>
        <button type="button" class="secondary-btn" onclick="closeModal()">Close</button>
      `);try{let i=(await b(p(O,`tournaments`,e,`slots`))).docs.map(e=>e.data()).sort((e,t)=>Number(e.slotNumber||0)-Number(t.slotNumber||0)),a=i.length===0?`<div style="padding:18px 12px; text-align:center; font-size:0.8rem; color:#4B5563; background:#F8FAFC; border:1px solid #E5E7EB; border-radius:12px;">Abhi kisi player ne yeh match join nahi kiya hai.</div>`:i.map(e=>{let t=e.userName||(N.user&&e.userId===N.user.uid?N.profile?.name||`You`:`Player #${e.slotNumber}`),n=N.user&&e.userId===N.user.uid;return`
                <div class="joined-player-row">
                  <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                    <span class="font-num" style="color:#8B5CFF; font-weight:800; flex-shrink:0;">#${Number(e.slotNumber||0)}</span>
                    <div style="min-width:0;">
                      <div style="font-weight:700; font-size:0.84rem; color:#000000; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                        ${U(t)}${n?` (You)`:``}
                      </div>
                      ${e.ffUid?`<div class="font-mono-code" style="font-size:0.7rem; color:#4B5563;">FF UID: ${U(e.ffUid)}</div>`:``}
                    </div>
                  </div>
                  <span style="font-size:0.7rem; font-weight:700; color:#059669; flex-shrink:0;">JOINED</span>
                </div>
              `}).join(``),o=N.joins.some(t=>t.tournamentId===e&&t.status!==`refunded`),s=Number(t?.slotsTotal||0),c=Math.max(i.length,Number(t?.slotsFilled||0)),l=!!(t&&!o&&pt(t)&&c<s);K(`
          <h3 class="modal-title">${U(n)}</h3>
          <p class="modal-subtitle">${U(r)}</p>
          ${t?`
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:10px; padding:10px; border-radius:12px; background:#F8FAFC; border:1px solid #E5E7EB; text-align:center;">
              <div><div style="font-size:0.65rem; color:#4B5563;">PRIZE</div><div class="font-num" style="color:#8B5CFF; font-weight:800;">&#8377;${t.prizePool}</div></div>
              <div><div style="font-size:0.65rem; color:#4B5563;">PER KILL</div><div class="font-num" style="color:#000000; font-weight:800;">&#8377;${t.perKillPrize||0}</div></div>
              <div><div style="font-size:0.65rem; color:#4B5563;">ENTRY</div><div class="font-num" style="color:#059669; font-weight:800;">${Number(t.entryFee||0)===0?`FREE`:`&#8377;${t.entryFee}`}</div></div>
            </div>
          `:``}
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px; font-size:0.78rem; font-weight:700; color:#000000;">
            <span>Joined Players List</span>
            <span class="font-num" style="color:#8B5CFF;">${i.length}${s?` / ${s}`:``} Players</span>
          </div>
          <div class="joined-players-list">${a}</div>
          <div class="modal-btn-row">
            <button type="button" class="secondary-btn ripple-trigger" onclick="closeModal()">Close</button>
            ${l?`<button type="button" class="join-btn ripple-trigger" onclick="closeModal(); handleJoinClick('${U(e)}', this)">JOIN NOW</button>`:``}
          </div>
        `)}catch(t){j(t,A.LIST,`tournaments/${e}/slots`),K(`
          <h3 class="modal-title">${U(n)}</h3>
          <p class="modal-subtitle">Could not load joined players (${U(t?.message||`error`)}).</p>
          <button type="button" class="join-btn" onclick="closeModal()">Close</button>
        `)}};function Xt(e,t,n=``){let r=gt(e),i=_t(r,t);K(`
        <div class="modal-icon-circle">&#128293;</div>
        <h3 class="modal-title">SLOT BOOKED &#128293;</h3>
        <p class="modal-subtitle">You joined <strong>${U(e.name)}</strong> (${U(r)} &middot; ${U(e.map)})${n?`<br/>FF Name: <strong>${U(n)}</strong>`:``}.</p>
        <div class="slot-highlight-box">${U(i)}</div>
        <div class="modal-btn-row">
          <button type="button" class="secondary-btn ripple-trigger" onclick="closeModal()">Stay Here</button>
          <button type="button" class="join-btn ripple-trigger" onclick="closeModal(); switchTab('matches');">My Matches</button>
        </div>
      `)}function Zt(e,t){let n=B(t===void 0?N.profile?.walletBalance||0:t),r=B(e.entryFee||0),i=B(Math.max(0,r-n));K(`
        <div class="modal-icon-circle">&#9888;&#65039;</div>
        <h3 class="modal-title">LOW WALLET BALANCE</h3>
        <p class="modal-subtitle">Entry fee for <strong>${U(e.name)}</strong> is <strong class="font-num">&#8377;${r}</strong>. Your current wallet balance is <strong class="font-num" style="color:#8B5CFF;">&#8377;${n}</strong> (need <strong class="font-num" style="color:#DC2626;">&#8377;${i}</strong> more).</p>
        <div class="modal-btn-row">
          <button type="button" class="secondary-btn ripple-trigger" onclick="closeModal()">Cancel</button>
          <button type="button" class="join-btn ripple-trigger" onclick="closeModal(); openQuickAddModal(${Math.max(30,Math.ceil(i))});">Deposit &#8377;${Math.max(30,Math.ceil(i))}</button>
        </div>
      `)}function Qt(e,t,n){let r=t===`permission-denied`?`Firestore Security Rules rejected this write. Check: (1) Wallet balance is enough, (2) Your Profile IGN (2-24 chars) & numeric FF UID (5-20 digits) are valid, (3) Match is Upcoming or Live and not full.`:`Please review the live diagnostic detail below and retry.`;K(`
        <div class="modal-icon-circle">&#10060;</div>
        <h3 class="modal-title">BOOKING FAILED</h3>
        <p class="modal-subtitle">Could not book slot in <strong>${U(e?.name||`Tournament`)}</strong>.</p>
        <div class="err-diag-box">
          <div><strong>Code:</strong> <span class="font-mono-code">${U(t)}</span></div>
          <div style="margin-top:4px;"><strong>Detail:</strong> ${U(n)}</div>
          <div style="margin-top:6px; color:#7F1D1D;">${U(r)}</div>
        </div>
        <div class="modal-btn-row">
          <button type="button" class="secondary-btn ripple-trigger" onclick="closeModal()">Close</button>
          <button type="button" class="join-btn ripple-trigger" onclick="closeModal(); openEditProfileModal();">Check Profile &amp; UID</button>
        </div>
      `)}function $t(){let e=document.getElementById(`confetti-canvas`),t=e.getContext(`2d`),n=e.width=window.innerWidth,r=e.height=window.innerHeight,i=[`#8B5CFF`,`#6D28D9`,`#C4B5FD`,`#10B981`,`#000000`],a=Array.from({length:110},()=>{let e=-Math.PI/2+(Math.random()-.5)*1.9,t=6+Math.random()*11;return{x:n/2+(Math.random()-.5)*120,y:r*.62,vx:Math.cos(e)*t,vy:Math.sin(e)*t-2,w:6+Math.random()*6,h:4+Math.random()*5,rot:Math.random()*Math.PI*2,vRot:(Math.random()-.5)*.25,color:i[Math.floor(Math.random()*i.length)],alpha:1}});function o(){t.clearRect(0,0,n,r);let e=0;for(let n of a)n.vy+=.34,n.vx*=.99,n.x+=n.vx,n.y+=n.vy,n.rot+=n.vRot,n.y>r*.85&&(n.alpha-=.04),n.alpha>0&&n.y<r+40&&(e++,t.save(),t.globalAlpha=Math.max(0,n.alpha),t.translate(n.x,n.y),t.rotate(n.rot),t.fillStyle=n.color,t.fillRect(-n.w/2,-n.h/2,n.w,n.h),t.restore());e>0?requestAnimationFrame(o):t.clearRect(0,0,n,r)}requestAnimationFrame(o)}var en=[`home`,`filter`,`matches`,`wallet`,`profile`,`support`];window.switchTab=function(e){if(N.activeTab===e)return;let t=en.indexOf(e)<en.indexOf(N.activeTab);N.activeTab=e,document.querySelectorAll(`.tab-page`).forEach(e=>e.classList.remove(`active`,`slide-from-left`));let n=document.getElementById(`tab-${e}`);n&&(t&&n.classList.add(`slide-from-left`),n.classList.add(`active`));let r=e===`support`?`profile`:e;document.querySelectorAll(`.nav-tab-btn`).forEach(e=>{let t=e.dataset.tab===r;e.classList.toggle(`active`,t),e.classList.remove(`icon-bounce`),t&&(e.offsetWidth,e.classList.add(`icon-bounce`))}),window.scrollTo({top:0,behavior:`smooth`})},window.openHelpSupportPage=function(){switchTab(`support`)};var tn=null;function q(e){let t=document.getElementById(`toast-banner`);t.textContent=e,t.classList.add(`show`),clearTimeout(tn),tn=setTimeout(()=>t.classList.remove(`show`),2800)}window.showToast=q;var nn=`ff_reminded_matches_v1`,rn=`ff_match_alerts_enabled`,an=new Set,J=null,on=null;function Y(){try{return localStorage.getItem(rn)!==`false`}catch{return!0}}function sn(){let e=Y(),t=typeof Notification<`u`?Notification.permission:`unsupported`,n=document.getElementById(`push-alerts-toggle-btn`);n&&(n.classList.toggle(`active`,e),n.innerHTML=e?t===`granted`?`&#128276; Push Alerts: LIVE`:`&#128276; Enable Push`:`&#128277; Push Alerts: OFF`);let r=document.getElementById(`header-bell-dot`);r&&(e?t===`granted`?(r.textContent=`ON`,r.style.background=`#10B981`):(r.textContent=`!`,r.style.background=`#8B5CFF`):(r.textContent=`0`,r.style.background=`#64748B`));let i=document.getElementById(`profile-notif-status`);i&&(e?t===`granted`?(i.textContent=`Enabled (Live) ›`,i.style.color=`var(--emerald)`):t===`denied`?(i.textContent=`Blocked in Browser ›`,i.style.color=`var(--neon-red)`):(i.textContent=`Tap to Enable ›`,i.style.color=`var(--neon-gold)`):(i.textContent=`Paused ›`,i.style.color=`var(--text-muted)`))}function cn(){try{let e=localStorage.getItem(nn);return e?JSON.parse(e):{}}catch{return{}}}function ln(e){an.add(e);try{let t=cn();t[e]=Date.now(),localStorage.setItem(nn,JSON.stringify(t))}catch{}}function un(e){return an.has(e)?!0:!!cn()[e]}function X(){try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e,n=t.currentTime;[660,880].forEach((e,r)=>{let i=t.createOscillator(),a=t.createGain();i.type=`sine`,i.frequency.setValueAtTime(e,n+r*.12),a.gain.setValueAtTime(.08,n+r*.12),a.gain.exponentialRampToValueAtTime(.001,n+r*.12+.22),i.connect(a),a.connect(t.destination),i.start(n+r*.12),i.stop(n+r*.12+.24)})}catch{}}async function Z(e,t,n={}){if(!n.force&&!Y()||typeof Notification>`u`||Notification.permission!==`granted`)return;let r={body:t,icon:`/assets/aistudio/image_c46b053b_705aef50.jpg`,badge:`/assets/aistudio/image_c46b053b_705aef50.jpg`,tag:n.tag||`ff-battle-zone-alert`,renotify:!0,data:{url:n.url||`/`}};try{if(`serviceWorker`in navigator){let t=await navigator.serviceWorker.getRegistration(`/sw.js`)||await navigator.serviceWorker.getRegistration();if(t&&typeof t.showNotification==`function`){await t.showNotification(e,r);return}}let t=new Notification(e,r);t.onclick=()=>{try{window.focus()}catch{}n.targetTab&&switchTab(n.targetTab),t.close()}}catch{}}function Q({kicker:e,title:t,bodyHtml:n,ctaLabel:r,targetTab:i,isCountdown:a=!1,matchData:o=null,copyRoomId:s=``,variant:c=``,autoHideMs:l=15e3}){let u=document.getElementById(`push-alert-banner`);u&&(J=a?o:null,window.__pushTargetTab=i||`matches`,window.__pushCopyRoomId=s||``,u.classList.toggle(`ban-alert`,c===`ban-alert`),u.innerHTML=`
        <div class="push-alert-top">
          <div class="push-alert-icon" aria-hidden="true">${c===`ban-alert`?`&#9940;`:`&#128276;`}</div>
          <div style="flex:1; min-width:0;">
            <div class="push-alert-kicker">${U(e)}</div>
            <div class="push-alert-title" ${a?`id="push-alert-countdown-title"`:``}>${U(t)}</div>
            <div class="push-alert-desc">${n}</div>
          </div>
        </div>
        <div class="push-alert-actions">
          <button type="button" class="push-btn-view" onclick="openMatchFromPush()">${U(r||`Open`)}</button>
          <button type="button" class="push-btn-close" onclick="dismissPushAlert()">Dismiss</button>
        </div>
      `,u.classList.add(`show`),clearTimeout(on),on=setTimeout(()=>{dismissPushAlert()},l))}function $(e=!1){if(!N.user||!N.profile?.banned)return;let t=Date.now();!e&&t-Pe<1500||(Pe=t,X(),Q({kicker:`FF BATTLE ZONE · ACCOUNT BANNED`,title:`YOUR ACCOUNT IS BANNED`,bodyHtml:`Aapka account Admin ne <strong>ban/suspend</strong> kar diya hai. Deposit, Withdraw aur Match Join block hain.`,ctaLabel:`View Profile`,targetTab:`profile`,variant:`ban-alert`,autoHideMs:25e3}),q(`Your account is banned by Admin. Deposit, Withdraw & Match Join blocked.`),Z(`FF BATTLE ZONE: Account Banned`,`Aapka account Admin ne ban kar diya hai. Deposit, Withdraw aur Match Join block hain.`,{tag:`ffbz-account-banned-${t}`,targetTab:`profile`,force:!0}))}function dn(e){if(!J)return;let t=Math.max(0,Math.floor((J.targetMs-e)/1e3)),n=t>0?I(t):`NOW`;Q({kicker:J.isSimulated?`FF BATTLE ZONE · PUSH SIMULATION`:`FF BATTLE ZONE · 5-MIN MATCH REMINDER`,title:`STARTS IN ${n} · SLOT #${J.slotNumber}`,bodyHtml:`<strong>${U(J.tournamentName)}</strong> (${U(R(J.mode))} · ${U(J.map)}) shuru hone wala hai! Room ID check karein.`,ctaLabel:`View Room ID`,targetTab:`matches`,isCountdown:!0,matchData:J})}function fn(e,t=!1){let n=Date.now(),r=t?n+3e5:Number(e.matchTimestampMs||n+3e5),i={tournamentId:e.tournamentId||`live_match`,tournamentName:e.tournamentName||`FF BATTLE ZONE MATCH`,mode:e.mode||`FULL MAP`,map:e.map||`Bermuda`,slotNumber:e.slotNumber||1,targetMs:r,isSimulated:t};J=i,dn(n),X();let a=Math.max(1,Math.floor((r-n)/1e3));q(`Match Alert: ${i.tournamentName} starts in ${I(a)}!`),Z(`FF BATTLE ZONE: Starts in ${I(a)}!`,`${i.tournamentName} (Slot #${i.slotNumber}) — Check Room ID now.`,{tag:`ffbz-5min-${i.tournamentId}`,targetTab:`matches`})}function pn(e,t){if(!t)return;let n=N.joins.find(t=>t.tournamentId===e&&t.status===`joined`),r=N.tournaments.find(t=>t.id===e),i=n?.tournamentName||r?.name||`FF Tournament`,a=n?.slotNumber||1;X(),Q({kicker:`FF BATTLE ZONE · ROOM ID & PASS LIVE`,title:`${i} · SLOT #${a}`,bodyHtml:`Room ID: <strong>${U(t.roomId)}</strong> &middot; Password: <strong>${U(t.roomPassword)}</strong>`,ctaLabel:`Copy & Open Match`,targetTab:`matches`,copyRoomId:e}),q(`Room ID & Password received for ${i}!`),Z(`Room ID & Password Live!`,`${i} (Slot #${a}) — Room ID: ${t.roomId} | Pass: ${t.roomPassword}`,{tag:`ffbz-room-${e}`,targetTab:`matches`})}function mn(e){if(!Y())return;X();let t=e.tournamentName||`FF Tournament`,n=e.slotNumber||1;Q({kicker:`FF BATTLE ZONE · TOURNAMENT STARTED`,title:`MATCH LIVE NOW · SLOT #${n}`,bodyHtml:`<strong>${U(t)}</strong> abhi start ho gaya hai! Custom Room join karein.`,ctaLabel:`Open Room ID`,targetTab:`matches`}),q(`Tournament Started: ${t} (Slot #${n})!`),Z(`Tournament Starts Now!`,`${t} (Slot #${n}) is LIVE. Enter the match room immediately!`,{tag:`ffbz-start-${e.tournamentId}`,targetTab:`matches`})}function hn(e){if(!Y())return;X();let t=N.user&&e.winnerUserId===N.user.uid,n=e.tournamentName||`Tournament`,r=e.winnerName||`Champion`,i=Number(e.winnerBonus||0);Q({kicker:`FF BATTLE ZONE · WINNER ANNOUNCED`,title:t?`BOOYAH! YOU WON +₹${i}`:`WINNER: ${r}`,bodyHtml:t?`Congratulations! Aapne <strong>${U(n)}</strong> jeet liya aur ₹${i} wallet mein add ho gaya.`:`<strong>${U(n)}</strong> ke official results &amp; screenshot publish ho gaye hain.`,ctaLabel:t?`View Wallet`:`View Results`,targetTab:t?`wallet`:`home`}),q(t?`BOOYAH! You won ₹${i} in ${n}!`:`Winner Announced: ${r} won ${n}!`),Z(t?`Winner Announced: You won ₹${i}!`:`Winner Announced: ${n}`,t?`BOOYAH! ₹${i} winning prize credited for ${n}.`:`${r} won ${n}! Tap to view official results & kills.`,{tag:`ffbz-result-${e.id||n}`,targetTab:t?`wallet`:`home`})}function gn(e){X();let t=Number(e?.amount||3);Q({kicker:`FF BATTLE ZONE · REFER & EARN`,title:`Refer Bonus ₹${t} Received`,bodyHtml:`Aapke referred dost ne apna pehla deposit complete kar liya hai! <strong>₹${t}</strong> aapke Bonus Wallet me add ho gaya hai.`,ctaLabel:`Open Wallet`,targetTab:`wallet`}),q(`Refer Bonus ₹${t} Received`),Z(`Refer Bonus ₹${t} Received`,`Aapke referred dost ke pehle deposit par ₹${t} Bonus Wallet me add ho gaya hai!`,{tag:`ffbz-ref-bonus-${e?.id||Date.now()}`,targetTab:`wallet`,force:!0})}function _n(e){X();let t=Number(e?.amount||0);Q({kicker:`FF BATTLE ZONE · MATCH REFUND`,title:`₹${t} COIN REFUND CREDITED`,bodyHtml:`Match cancel hone ki wajah se <strong>₹${t}</strong> aapke Wallet me auto-refund kar diya gaya hai.`,ctaLabel:`Open Wallet`,targetTab:`wallet`}),q(`Match Cancelled: ₹${t} Wallet me refund ho gaya!`),Z(`Match Refund: ₹${t} Credited`,`Cancelled match ki entry fee ₹${t} aapke wallet me refund kar di gayi hai.`,{tag:`ffbz-refund-${e?.id||Date.now()}`,targetTab:`wallet`,force:!0})}function vn(e){if(!Y())return;X();let t=Number(e.amount||0),n=e.upiId||`your account`,r=e.utrNumber?` · UTR: ${e.utrNumber}`:``;Q({kicker:`FF BATTLE ZONE · WITHDRAWAL APPROVED`,title:`₹${t} TRANSFER APPROVED`,bodyHtml:`Aapka <strong>₹${t}</strong> withdrawal (${U(n)}${e.utrNumber?` · UTR: <strong>${U(e.utrNumber)}</strong>`:``}) admin ne approve karke transfer kar diya hai.`,ctaLabel:`Open Wallet`,targetTab:`wallet`}),q(`Withdrawal Approved: ₹${t} sent to ${n}${r}!`),Z(`Withdrawal Approved: ₹${t}`,`Your ₹${t} payout to ${n}${r} has been approved and processed!`,{tag:`ffbz-withdraw-${e.id||t}`,targetTab:`wallet`})}function yn(e){if(Y()&&N.user&&N.joins.length>0){let t=new Map(N.tournaments.map(e=>[e.id,e]));for(let n of N.joins){if(!dt(n,t))continue;let r=Number(n.matchTimestampMs||0)-e;if(r>0&&r<=3e5){let e=`${N.user.uid}_${n.tournamentId}_${n.matchTimestampMs}`;if(!un(e)){ln(e),fn(n,!1);break}}else if(r<=0&&r>-18e4){let e=`start_${N.user.uid}_${n.tournamentId}_${n.matchTimestampMs}`;if(!un(e)){ln(e),mn(n);break}}}}if(J){let t=document.getElementById(`push-alert-countdown-title`);if(t){let n=Math.max(0,Math.floor((J.targetMs-e)/1e3));t.textContent=`STARTS IN ${n>0?I(n):`NOW`} · SLOT #${J.slotNumber}`}}}window.enableBrowserNotifications=async function(){try{localStorage.setItem(rn,`true`)}catch{}if(typeof Notification>`u`)sn(),q(`Browser notifications not supported on this browser; in-app alerts are active.`);else if(Notification.permission===`granted`)sn(),Z(`FF BATTLE ZONE Alerts Active!`,`You will receive live push alerts for Tournament Starts, Winner Announced & Withdrawal Approved.`,{tag:`ffbz-test-ready`}),q(`Real-time Browser Push Notifications are already enabled!`);else if(Notification.permission===`denied`)sn(),q(`Notifications blocked in browser settings. Allow Notifications for this site in Chrome settings.`);else try{let e=await Notification.requestPermission();sn(),e===`granted`?(Z(`FF BATTLE ZONE Alerts Enabled!`,`Live push alerts ON for Tournament Starts, Winner Announced & Withdrawal Approved.`,{tag:`ffbz-enabled`}),q(`Push Notifications enabled successfully!`)):q(`Notification permission declined. In-app alerts remain active.`)}catch{q(`Could not request notification permission.`)}},window.toggleMatchAlerts=async function(){let e=!Y();try{localStorage.setItem(rn,e?`true`:`false`)}catch{}if(e&&typeof Notification<`u`&&Notification.permission==="default")try{await Notification.requestPermission()}catch{}sn(),q(e?`Real-Time Push Alerts enabled!`:`Real-Time Push Alerts paused.`)},window.simulateFiveMinPush=async function(){if(typeof Notification<`u`&&Notification.permission==="default")try{await Notification.requestPermission(),sn()}catch{}let e=N.joins.find(e=>e.status===`joined`),t=N.tournaments[0];!e&&!t?q(`Abhi koi match list nahi hua hai.`):fn(e||{tournamentId:t.id,tournamentName:t.name,mode:t.mode,map:t.map,slotNumber:1},!0)},window.dismissPushAlert=function(){clearTimeout(on),J=null,document.getElementById(`push-alert-banner`)?.classList.remove(`show`,`ban-alert`)},document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&N.user&&N.profile?.banned&&$(!1)}),window.addEventListener(`pageshow`,()=>{N.user&&N.profile?.banned&&$(!1)}),window.openMatchFromPush=function(){let e=window.__pushTargetTab||`matches`,t=window.__pushCopyRoomId||``;window.__pushCopyRoomId=``,dismissPushAlert(),switchTab(e),t&&typeof window.copyRoomCreds==`function`&&window.copyRoomCreds(t)},document.addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.ripple-trigger, .filter-btn, .nav-tab-btn`);if(!t)return;let n=t.getBoundingClientRect(),r=Math.max(n.width,n.height),i=document.createElement(`span`);i.className=`ripple-wave`,i.style.width=i.style.height=`${r}px`,i.style.left=`${e.clientX-n.left-r/2}px`,i.style.top=`${e.clientY-n.top-r/2}px`,t.appendChild(i),setTimeout(()=>i.remove(),580)}),setInterval(()=>{let e=Date.now(),t=!1;document.querySelectorAll(`#tournament-grid .t-card[data-lobby-expire-ms]`).forEach(n=>{let r=Number(n.getAttribute(`data-lobby-expire-ms`)||0),i=Number(n.getAttribute(`data-start-ms`)||0),a=n.getAttribute(`data-in-grace`)===`1`;(r>0&&e>=r||!a&&i>0&&e>=i)&&(t=!0)}),t?z():(document.querySelectorAll(`[data-countdown-ms]`).forEach(t=>{let n=Number(t.getAttribute(`data-countdown-ms`));t.textContent=`Starts in ${I(Math.max(0,Math.floor((n-e)/1e3)))}`}),document.querySelectorAll(`#tournament-grid [data-grace-end-ms]`).forEach(t=>{let n=Number(t.getAttribute(`data-grace-end-ms`)),r=Math.max(0,Math.floor((n-e)/1e3));t.classList.contains(`live-badge`)?t.innerHTML=`<span class="live-dot"></span>LIVE · ${I(r)}`:t.textContent=`STARTED · ${I(r)}`}));let n=!1;document.querySelectorAll(`#matches-list .match-card[data-match-expire-ms]`).forEach(t=>{let r=Number(t.getAttribute(`data-match-expire-ms`)||0),i=Number(t.getAttribute(`data-start-ms`)||0),a=t.getAttribute(`data-in-grace`)===`1`;(r>0&&e>=r||!a&&i>0&&e>=i)&&(n=!0)}),n?(H(),xt()):document.querySelectorAll(`#matches-list [data-grace-end-ms]`).forEach(t=>{let n=Number(t.getAttribute(`data-grace-end-ms`));t.textContent=`Active · ${I(Math.max(0,Math.floor((n-e)/1e3)))}`}),yn(e)},1e3),`serviceWorker`in navigator&&navigator.serviceWorker.register(`/sw.js`).catch(()=>{}),Ae(document),sn();