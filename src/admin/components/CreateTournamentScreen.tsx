import React, { useEffect, useState } from 'react';
import { CalendarClock, KeyRound, Lock, MapPin, Rocket, Shield, Trophy, Users } from 'lucide-react';
import {
  getDefaultSlotsForLobby,
  getLobbyAllowedModes,
  getLobbyShortLabel,
  MATCH_TYPES,
  TOURNAMENT_MAPS,
  TOURNAMENT_VERSIONS,
  type AssignedLobby,
  type TournamentMatchType,
  type TournamentMode,
  type TournamentStatus,
  type TournamentVersion,
} from '../types';

export interface CreateTournamentPayload {
  name: string;
  dateTimeLocal: string;
  map: string;
  mode: TournamentMode;
  matchType: TournamentMatchType;
  version: TournamentVersion;
  entryFee: number;
  perKillPrize: number;
  winnerPrize: number;
  slotsTotal: number;
  roomId: string;
  roomPassword: string;
  status: TournamentStatus;
}

interface CreateTournamentScreenProps {
  assignedLobby: AssignedLobby;
  selectedLobby?: TournamentMode;
  onSelectLobby?: (lobby: TournamentMode) => void;
  onPublish: (payload: CreateTournamentPayload) => Promise<boolean>;
  isSubmitting: boolean;
}

function getDefaultDateTimeLocal(): string {
  const d = new Date(Date.now() + 2 * 3600 * 1000);
  d.setMinutes(0, 0, 0);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function parseEntryFeeValue(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.toUpperCase() === 'FREE') return 0;
  const num = Number(trimmed);
  if (!Number.isFinite(num) || num < 0) return null;
  return Math.round(num * 100) / 100;
}

export const CreateTournamentScreen: React.FC<CreateTournamentScreenProps> = ({
  assignedLobby,
  selectedLobby,
  onSelectLobby,
  onPublish,
  isSubmitting,
}) => {
  const availableModes = getLobbyAllowedModes(assignedLobby);
  const fallbackMode: TournamentMode = Array.isArray(assignedLobby)
    ? assignedLobby[0]
    : assignedLobby === 'ALL'
    ? 'FULL MAP'
    : assignedLobby;
  const defaultMode: TournamentMode =
    selectedLobby && availableModes.includes(selectedLobby) ? selectedLobby : fallbackMode;
  const defaultSlots = getDefaultSlotsForLobby(defaultMode);

  const [title, setTitle] = useState('');
  const [dateTimeLocal, setDateTimeLocal] = useState<string>(getDefaultDateTimeLocal);
  const [matchType, setMatchType] = useState<TournamentMatchType | ''>('');
  const [version, setVersion] = useState<TournamentVersion>('TPP');
  const [map, setMap] = useState<string>('Bermuda');
  const [mode, setMode] = useState<TournamentMode>(defaultMode);
  const [entryFee, setEntryFee] = useState('20');
  const [perKillPrize, setPerKillPrize] = useState('15');
  const [winnerPrize, setWinnerPrize] = useState('500');
  const [slotsTotal, setSlotsTotal] = useState(defaultSlots);
  const [roomId, setRoomId] = useState('');
  const [roomPassword, setRoomPassword] = useState('');
  const [status, setStatus] = useState<TournamentStatus>('upcoming');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (selectedLobby && availableModes.includes(selectedLobby)) {
      setMode(selectedLobby);
      setSlotsTotal(getDefaultSlotsForLobby(selectedLobby));
      setMatchType('');
      setFormError('');
      return;
    }
    if (!availableModes.includes(mode)) {
      setMode(defaultMode);
      setSlotsTotal(defaultSlots);
    }
  }, [assignedLobby, selectedLobby]);

  function handleSelectMode(m: TournamentMode) {
    setMode(m);
    onSelectLobby?.(m);
    if (!matchType) {
      setSlotsTotal(getDefaultSlotsForLobby(m));
    }
  }

  function handleSelectMatchType(nextType: TournamentMatchType | '') {
    setMatchType(nextType);
    setFormError('');
    if (nextType === 'Solo') {
      if (mode === 'FULL MAP' || mode === 'SURVIVAL' || Number(slotsTotal) < 2) {
        setSlotsTotal('48');
      }
    } else if (nextType === 'Duo') {
      if (mode === 'FULL MAP' || mode === 'SURVIVAL') {
        setSlotsTotal('48');
      } else if (Number(slotsTotal) < 2) {
        setSlotsTotal('2');
      }
    } else if (nextType === 'Squad') {
      if (mode === 'FULL MAP' || mode === 'SURVIVAL') {
        setSlotsTotal('48');
      } else if (Number(slotsTotal) < 4) {
        setSlotsTotal('4');
      }
    }
  }

  const parsedEntryFeePreview = parseEntryFeeValue(entryFee);
  const isEntryFree = parsedEntryFeePreview === 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError('');

    if (!matchType) {
      setFormError('Match Type (Solo / Duo / Squad) select karna zaroori hai.');
      return;
    }

    const trimmedTitle = title.trim();
    if (trimmedTitle.length < 3 || trimmedTitle.length > 64) {
      setFormError('Tournament Title must be 3 to 64 characters.');
      return;
    }
    if (!dateTimeLocal) {
      setFormError('Please select a valid Match Date & Time.');
      return;
    }
    if (!availableModes.includes(mode)) {
      setFormError(`Mode "${mode}" aapki assigned lobby (${getLobbyShortLabel(assignedLobby)}) ke bahar hai.`);
      return;
    }
    const parsedEntry = parseEntryFeeValue(entryFee);
    if (parsedEntry === null) {
      setFormError('Entry Fee me sahi number ya "FREE" likhein.');
      return;
    }
    const slots = Math.floor(Number(slotsTotal));
    if (!Number.isFinite(slots) || slots < 2 || slots > 100) {
      setFormError('Total Slots must be between 2 and 100.');
      return;
    }

    const ok = await onPublish({
      name: trimmedTitle.toUpperCase(),
      dateTimeLocal,
      map,
      mode,
      matchType,
      version,
      entryFee: parsedEntry,
      perKillPrize: Math.max(0, Number(perKillPrize) || 0),
      winnerPrize: Math.max(0, Number(winnerPrize) || 0),
      slotsTotal: slots,
      roomId: roomId.trim(),
      roomPassword: roomPassword.trim(),
      status,
    });

    if (ok) {
      setTitle('');
      setMatchType('');
      setRoomId('');
      setRoomPassword('');
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold tracking-wide text-white sm:text-2xl">
            Create Tournament · {mode}
          </h2>
          <p className="mt-0.5 text-sm text-slate-400">
            Configure match type, version, map, prizes, slots, and optional Room ID credentials in one screen.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 rounded-xl border border-[#FF6B00]/45 bg-[#FF6B00]/15 px-3.5 py-2 text-xs font-bold text-[#FF9E5E]">
            {mode} LOBBY
          </div>
          {assignedLobby !== 'ALL' && (
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#FFC107]/40 bg-[#FFC107]/10 px-3.5 py-2 text-xs font-bold text-[#FFC107]">
              <Lock className="h-3.5 w-3.5" />
              {getLobbyShortLabel(assignedLobby)} ONLY
            </div>
          )}
        </div>
      </div>

      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="rounded-2xl border border-white/10 bg-[#12182B] p-5 sm:p-7"
      >
        {formError && (
          <div className="mb-5 rounded-xl border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-4 py-3 text-sm font-semibold text-[#FF8A80]">
            {formError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Title */}
          <div className="md:col-span-2">
            <label htmlFor="create-title" className="mb-2 block text-xs font-bold tracking-wider text-slate-300 uppercase">
              Tournament Title
            </label>
            <input
              id="create-title"
              type="text"
              maxLength={64}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. BERMUDA GRAND BATTLE #42"
              className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-4 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-[#FF6B00] focus:outline-none"
            />
          </div>

          {/* Match Type (COMPULSORY), Version, Map */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-2">
            <div>
              <label htmlFor="create-match-type" className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
                <Users className="h-3.5 w-3.5 text-[#FF6B00]" />
                Match Type *
              </label>
              <select
                id="create-match-type"
                required
                value={matchType}
                onChange={(e) => handleSelectMatchType(e.target.value as TournamentMatchType | '')}
                className={`min-h-[48px] w-full rounded-xl border bg-[#0A0A0F] px-4 text-sm font-semibold text-white focus:border-[#FF6B00] focus:outline-none ${
                  !matchType ? 'border-[#FF6B00]/60' : 'border-white/15'
                }`}
              >
                <option value="">-- Select Match Type --</option>
                {MATCH_TYPES.map((mt) => (
                  <option key={mt} value={mt}>
                    {mt}
                  </option>
                ))}
              </select>
              {!matchType && (
                <p className="mt-1.5 text-[11px] font-semibold text-[#FFC107]">
                  Compulsory: Solo, Duo ya Squad select karein
                </p>
              )}
            </div>

            <div>
              <label htmlFor="create-version" className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
                <Shield className="h-3.5 w-3.5 text-[#FF6B00]" />
                Version
              </label>
              <select
                id="create-version"
                value={version}
                onChange={(e) => setVersion(e.target.value as TournamentVersion)}
                className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-4 text-sm font-semibold text-white focus:border-[#FF6B00] focus:outline-none"
              >
                {TOURNAMENT_VERSIONS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="create-map" className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
                <MapPin className="h-3.5 w-3.5 text-[#FF6B00]" />
                Map
              </label>
              <select
                id="create-map"
                value={map}
                onChange={(e) => setMap(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-4 text-sm font-semibold text-white focus:border-[#FF6B00] focus:outline-none"
              >
                {TOURNAMENT_MAPS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date Time */}
          <div className="md:col-span-2">
            <label htmlFor="create-datetime" className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
              <CalendarClock className="h-3.5 w-3.5 text-[#FF6B00]" />
              Date &amp; Time
            </label>
            <input
              id="create-datetime"
              type="datetime-local"
              value={dateTimeLocal}
              onChange={(e) => setDateTimeLocal(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-4 font-mono text-sm font-bold text-white focus:border-[#FF6B00] focus:outline-none"
            />
          </div>

          {/* Mode / Lobby Type (3-column Grid ONLY) */}
          <div className="md:col-span-2">
            <span className="mb-2 block text-xs font-bold tracking-wider text-slate-300 uppercase">
              Lobby Category {assignedLobby !== 'ALL' ? `(${getLobbyShortLabel(assignedLobby)} Only)` : ''}
            </span>
            <div
              role="radiogroup"
              aria-label="Lobby Category"
              className="grid grid-cols-3 gap-2 rounded-xl border border-white/15 bg-[#0A0A0F] p-2"
            >
              {availableModes.map((m) => (
                <button
                  key={m}
                  type="button"
                  role="radio"
                  aria-checked={mode === m}
                  onClick={() => handleSelectMode(m)}
                  className={`min-h-[44px] rounded-lg px-2 text-xs font-bold whitespace-nowrap transition ${
                    mode === m
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/25'
                      : 'bg-white/[0.03] text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Status */}
          <div className="md:col-span-2">
            <span className="mb-2 block text-xs font-bold tracking-wider text-slate-300 uppercase">
              Initial Status
            </span>
            <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/15 bg-[#0A0A0F] p-1.5">
              <button
                type="button"
                onClick={() => setStatus('upcoming')}
                className={`min-h-[38px] rounded-lg px-3 text-xs font-bold transition ${
                  status === 'upcoming' ? 'bg-[#FFC107] text-[#0A0A0F]' : 'text-slate-400 hover:text-white'
                }`}
              >
                Upcoming
              </button>
              <button
                type="button"
                onClick={() => setStatus('live')}
                className={`min-h-[38px] rounded-lg px-3 text-xs font-bold transition ${
                  status === 'live' ? 'bg-[#00C853] text-[#05180B]' : 'text-slate-400 hover:text-white'
                }`}
              >
                Live Now
              </button>
            </div>
          </div>

          {/* Prize Pool, Per Kill & Entry Fee Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:col-span-2">
            <div>
              <label htmlFor="create-winner-prize" className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
                <Trophy className="h-3.5 w-3.5 text-[#FFC107]" />
                Prize Pool (₹)
              </label>
              <input
                id="create-winner-prize"
                type="number"
                min={0}
                value={winnerPrize}
                onChange={(e) => setWinnerPrize(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-4 font-mono text-base font-bold tabular-nums text-[#FFC107] focus:border-[#FF6B00] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="create-perkill" className="mb-2 block text-xs font-bold tracking-wider text-slate-300 uppercase">
                Per Kill (₹)
              </label>
              <input
                id="create-perkill"
                type="number"
                min={0}
                value={perKillPrize}
                onChange={(e) => setPerKillPrize(e.target.value)}
                className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-4 font-mono text-base font-bold tabular-nums text-[#00C853] focus:border-[#FF6B00] focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <label htmlFor="create-entry" className="block text-xs font-bold tracking-wider text-slate-300 uppercase">
                  Entry Fee (₹ / FREE)
                </label>
                <button
                  type="button"
                  onClick={() => setEntryFee('FREE')}
                  className={`rounded-md px-2 py-0.5 text-[10px] font-bold uppercase transition ${
                    isEntryFree
                      ? 'bg-[#00C853] text-[#05180B]'
                      : 'border border-white/15 bg-white/5 text-slate-300 hover:text-white'
                  }`}
                >
                  FREE
                </button>
              </div>
              <div className="relative">
                <input
                  id="create-entry"
                  type="text"
                  inputMode="numeric"
                  value={entryFee}
                  onChange={(e) => setEntryFee(e.target.value)}
                  placeholder="0 or FREE"
                  className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-4 pr-16 font-mono text-base font-bold tabular-nums text-white focus:border-[#FF6B00] focus:outline-none"
                />
                {isEntryFree && (
                  <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-md bg-[#00C853]/20 px-2 py-0.5 text-[11px] font-bold text-[#69F0AE]">
                    FREE
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Total Slots */}
          <div className="md:col-span-2">
            <label htmlFor="create-slots" className="mb-2 block text-xs font-bold tracking-wider text-slate-300 uppercase">
              Total Slots (Quick Select 2 / 4 / 8 / 12 / 24 / 48 or Manual Input)
            </label>
            <div className="flex flex-wrap items-center gap-2.5">
              {['2', '4', '8', '12', '24', '48'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setSlotsTotal(preset)}
                  className={`min-h-[46px] min-w-[74px] rounded-xl border px-4 font-mono text-sm font-bold transition ${
                    slotsTotal === preset
                      ? 'border-[#FF6B00] bg-[#FF6B00]/20 text-white'
                      : 'border-white/15 bg-[#0A0A0F] text-slate-300 hover:border-white/30'
                  }`}
                >
                  {preset} Slots
                </button>
              ))}
              <input
                id="create-slots"
                type="number"
                min={2}
                max={100}
                value={slotsTotal}
                onChange={(e) => setSlotsTotal(e.target.value)}
                className="min-h-[46px] w-32 rounded-xl border border-white/15 bg-[#0A0A0F] px-4 font-mono text-base font-bold tabular-nums text-white focus:border-[#FF6B00] focus:outline-none"
              />
            </div>
          </div>

          {/* Room ID & Password */}
          <div>
            <label htmlFor="create-room-id" className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
              <KeyRound className="h-3.5 w-3.5 text-[#FFC107]" />
              Room ID (Optional)
            </label>
            <input
              id="create-room-id"
              type="text"
              maxLength={32}
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              placeholder="e.g. 84920145"
              className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-4 font-mono text-sm font-bold text-white placeholder:text-slate-500 focus:border-[#FF6B00] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="create-room-pass" className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-slate-300 uppercase">
              <KeyRound className="h-3.5 w-3.5 text-[#FFC107]" />
              Room Password (Optional)
            </label>
            <input
              id="create-room-pass"
              type="text"
              maxLength={32}
              value={roomPassword}
              onChange={(e) => setRoomPassword(e.target.value)}
              placeholder="e.g. FF779"
              className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#0A0A0F] px-4 font-mono text-sm font-bold text-white placeholder:text-slate-500 focus:border-[#FF6B00] focus:outline-none"
            />
          </div>
        </div>

        {/* Big Orange Publish Button */}
        <div className="mt-7 border-t border-white/10 pt-5">
          <button
            type="submit"
            disabled={isSubmitting || !matchType}
            className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#FF6B00] px-6 py-3 font-[family-name:var(--font-display)] text-base font-bold tracking-wide text-white shadow-xl shadow-[#FF6B00]/30 transition hover:bg-[#ff7f24] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Rocket className="h-5 w-5" />
            {isSubmitting
              ? 'Publishing Tournament...'
              : !matchType
              ? 'Select Match Type First (Solo / Duo / Squad)'
              : 'Publish Tournament'}
          </button>
        </div>
      </form>
    </div>
  );
};
