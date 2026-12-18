import { COUNTRIES } from './i18n';

export interface PersistedUserState {
  userName: string;
  userCountry: string;
  currentBalance: number;
  netProfit: number;
  updatedAt: number;
}

export const USER_STATE_STORAGE_KEY = 'bidhaahub_user_state_v9';
const LEGACY_KEYS = [
  'bidhaahub_user_state_v1',
  'bidhaahub_user_state_v2',
  'bidhaahub_user_state_v3',
  'bidhaahub_user_state_v4',
  'bidhaahub_user_state_v5',
  'bidhaahub_user_state_v6',
  'bidhaahub_user_state_v7',
  'bidhaahub_user_state_v8',
  'bidhaahub_withdrawal_requests_v1',
  'bidhaahub_balance_v1',
  'bidhaahub_profit_v1',
  'postalipwa_balance_v1',
  'postalipwa_profit_v1',
  'postalipwa_account_v1',
];
const LEGACY_IDB_NAMES = [
  'bidhaahub_persistent_db',
  'bidhaahub_persistent_db_v2',
  'bidhaahub_persistent_db_v3',
  'bidhaahub_persistent_db_v4',
  'bidhaahub_persistent_db_v5',
  'bidhaahub_persistent_db_v6',
  'bidhaahub_persistent_db_v7',
  'bidhaahub_persistent_db_v8',
];

const TWO_YEARS_SECONDS = 60 * 60 * 24 * 730;
const IDB_NAME = 'bidhaahub_persistent_db_v9';
const IDB_STORE = 'user_state';
const IDB_RECORD_KEY = 'primary_profile';
const CACHE_VAULT_NAME = 'bidhaahub_earnings_vault_v9';
const CACHE_VAULT_KEY = '/__bidhaahub_user_state_v9__.json';

const VALID_COUNTRIES = new Set(COUNTRIES.map((c) => c.name));

const LEGACY_PURGE_FLAG = 'bidhaahub_legacy_purged_v9';
let legacyPurgeScheduled = false;

export function purgeLegacyStorage(): void {
  if (legacyPurgeScheduled || typeof window === 'undefined') return;
  legacyPurgeScheduled = true;

  try {
    if (window.localStorage?.getItem(LEGACY_PURGE_FLAG) === '1') {
      return;
    }
  } catch {
    // Ignore localStorage read errors
  }

  const runCleanup = () => {
    try {
      if (window.localStorage) {
        for (const key of LEGACY_KEYS) {
          window.localStorage.removeItem(key);
        }
        window.localStorage.setItem(LEGACY_PURGE_FLAG, '1');
      }
    } catch {
      // Ignore localStorage errors
    }

    try {
      if (typeof document !== 'undefined') {
        for (const key of LEGACY_KEYS) {
          document.cookie = `${key}=; max-age=0; path=/; SameSite=Lax`;
        }
      }
    } catch {
      // Ignore cookie errors
    }

    try {
      if ('indexedDB' in window) {
        for (const dbName of LEGACY_IDB_NAMES) {
          window.indexedDB.deleteDatabase(dbName);
        }
      }
    } catch {
      // Ignore IndexedDB errors
    }
  };

  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(runCleanup, { timeout: 4000 });
  } else {
    globalThis.setTimeout(runCleanup, 2500);
  }
}

function sanitizeState(raw: unknown): PersistedUserState | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const userName = typeof obj.userName === 'string' ? obj.userName.trim() : '';
  const userCountry = typeof obj.userCountry === 'string' ? obj.userCountry.trim() : '';
  if (!userName || !userCountry || !VALID_COUNTRIES.has(userCountry)) {
    return null;
  }

  const rawBalance = Number(obj.currentBalance);
  const rawProfit = Number(obj.netProfit);
  const currentBalance =
    Number.isFinite(rawBalance) && rawBalance >= 0 ? Math.floor(rawBalance) : 0;
  const netProfit =
    Number.isFinite(rawProfit) && rawProfit >= 0 ? Math.floor(rawProfit) : 0;
  const rawUpdatedAt = Number(obj.updatedAt);
  const updatedAt = Number.isFinite(rawUpdatedAt) && rawUpdatedAt > 0 ? rawUpdatedAt : Date.now();

  return {
    userName,
    userCountry,
    currentBalance,
    netProfit,
    updatedAt,
  };
}

/**
 * Picks the strongest persisted record across all storage layers so a fresh 0/0
 * value can never wipe out real accumulated earnings stored in another layer.
 */
export function pickBestPersistedState(
  candidates: Array<PersistedUserState | null | undefined>
): PersistedUserState | null {
  let best: PersistedUserState | null = null;
  for (const item of candidates) {
    if (!item) continue;
    if (!best) {
      best = item;
      continue;
    }
    const itemTotal = item.currentBalance + item.netProfit;
    const bestTotal = best.currentBalance + best.netProfit;
    if (itemTotal > bestTotal) {
      best = item;
    } else if (itemTotal === bestTotal && item.updatedAt > best.updatedAt) {
      best = item;
    }
  }
  return best;
}

function readCookieState(): PersistedUserState | null {
  try {
    if (typeof document === 'undefined' || !document.cookie) return null;
    const prefix = `${USER_STATE_STORAGE_KEY}=`;
    const parts = document.cookie.split(';');
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.startsWith(prefix)) {
        const encoded = trimmed.slice(prefix.length);
        const parsed = JSON.parse(decodeURIComponent(encoded));
        return sanitizeState(parsed);
      }
    }
  } catch {
    // Ignore cookie parsing errors
  }
  return null;
}

function writeCookieState(state: PersistedUserState): void {
  try {
    if (typeof document === 'undefined') return;
    const encoded = encodeURIComponent(JSON.stringify(state));
    const expiresDate = new Date(Date.now() + TWO_YEARS_SECONDS * 1000).toUTCString();
    const secureFlag = window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `${USER_STATE_STORAGE_KEY}=${encoded}; max-age=${TWO_YEARS_SECONDS}; expires=${expiresDate}; path=/; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignore cookie errors
  }
}

function openStateDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      if (typeof window === 'undefined' || !('indexedDB' in window)) {
        resolve(null);
        return;
      }
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeIdbState(state: PersistedUserState): Promise<void> {
  const db = await openStateDb();
  if (!db) return;
  try {
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(state, IDB_RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore IndexedDB errors
  } finally {
    db.close();
  }
}

async function writeCacheVaultState(state: PersistedUserState): Promise<void> {
  try {
    if (typeof window === 'undefined' || !('caches' in window)) return;
    const cache = await window.caches.open(CACHE_VAULT_NAME);
    const response = new Response(JSON.stringify(state), {
      headers: { 'Content-Type': 'application/json' },
    });
    await cache.put(CACHE_VAULT_KEY, response);
  } catch {
    // Ignore Cache Storage errors
  }
}

async function readCacheVaultState(): Promise<PersistedUserState | null> {
  try {
    if (typeof window === 'undefined' || !('caches' in window)) return null;
    const cache = await window.caches.open(CACHE_VAULT_NAME);
    const match = await cache.match(CACHE_VAULT_KEY);
    if (!match) return null;
    const parsed = await match.json();
    return sanitizeState(parsed);
  } catch {
    return null;
  }
}

export async function loadPersistedUserStateFromIDB(): Promise<PersistedUserState | null> {
  purgeLegacyStorage();
  const db = await openStateDb();
  let idbState: PersistedUserState | null = null;
  if (db) {
    try {
      const raw = await new Promise<unknown>((resolve) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(IDB_RECORD_KEY);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      });
      idbState = sanitizeState(raw);
    } catch {
      idbState = null;
    } finally {
      db.close();
    }
  }

  const cacheState = await readCacheVaultState();
  return pickBestPersistedState([idbState, cacheState]);
}

/**
 * Synchronously loads saved user profile & earnings from localStorage (with cookie backup)
 * so returning visitors immediately see their exact balance with zero flicker.
 */
export function loadPersistedUserStateSync(): PersistedUserState | null {
  purgeLegacyStorage();

  let lsState: PersistedUserState | null = null;
  try {
    if (typeof window !== 'undefined') {
      const raw = window.localStorage.getItem(USER_STATE_STORAGE_KEY);
      if (raw) {
        lsState = sanitizeState(JSON.parse(raw));
      }
    }
  } catch {
    lsState = null;
  }

  const cookieState = readCookieState();
  return pickBestPersistedState([lsState, cookieState]);
}

let persistenceRequested = false;

/**
 * Persists user profile & accumulated earnings across 4 independent durable browser layers
 * (localStorage, 2-year cookie, IndexedDB, and Cache Storage) and requests persistent storage
 * from the browser so earnings remain intact even after a full year away.
 */
export function savePersistedUserState(state: PersistedUserState): void {
  purgeLegacyStorage();
  const clean = sanitizeState(state);
  if (!clean) return;

  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(USER_STATE_STORAGE_KEY, JSON.stringify(clean));
    }
  } catch {
    // Ignore localStorage quota/privacy errors
  }

  writeCookieState(clean);
  void writeIdbState(clean);
  void writeCacheVaultState(clean);

  if (!persistenceRequested) {
    persistenceRequested = true;
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.storage &&
        typeof navigator.storage.persist === 'function'
      ) {
        void navigator.storage.persist();
      }
    } catch {
      // Ignore storage persistence request errors
    }
  }
}
