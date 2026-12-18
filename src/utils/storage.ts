import type {
  AppSettings,
  NotificationItem,
  Review,
  StoredAccount,
  UserProfile,
} from '../types';
import { INITIAL_REVIEWS } from '../data/vehicles';

const KEYS = {
  onboarded: 'driverate_onboarded_v2',
  accounts: 'driverate_accounts_v1',
  session: 'driverate_session_v1',
  reviews: 'driverate_reviews_v1',
  favorites: 'driverate_favorites_v2',
  notifications: 'driverate_notifications_v1',
  settings: 'driverate_settings_v1',
  views: 'driverate_views_v1',
} as const;

export const AVATAR_COLORS = [
  '#0B4CE6',
  '#1D4ED8',
  '#0369A1',
  '#0F766E',
  '#334155',
  '#4338CA',
] as const;

export const DEFAULT_SETTINGS: AppSettings = {
  currency: 'PKR',
  reviewReminders: true,
  compactCards: false,
};

export function createGuestProfile(): UserProfile {
  return {
    id: 'guest-driver',
    name: 'Guest Driver',
    email: 'Local guest session',
    avatarColor: '#0B4CE6',
    isGuest: true,
    joinedAt: new Date().toISOString(),
  };
}

export function createWelcomeNotifications(): NotificationItem[] {
  return [
    {
      id: 'notif-welcome',
      title: 'Welcome to DriveRate',
      body: 'Explore vehicles, save favorites, compare specs, and publish your first driving review.',
      createdAt: new Date().toISOString(),
      read: false,
    },
  ];
}

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getHasOnboarded(): boolean {
  return safeRead<boolean>(KEYS.onboarded, false);
}

export function setHasOnboarded(value: boolean): void {
  safeWrite(KEYS.onboarded, value);
}

export function getStoredAccounts(): StoredAccount[] {
  return safeRead<StoredAccount[]>(KEYS.accounts, []);
}

export function saveStoredAccounts(accounts: StoredAccount[]): void {
  safeWrite(KEYS.accounts, accounts);
}

export function getStoredSession(): UserProfile | null {
  return safeRead<UserProfile | null>(KEYS.session, null);
}

export function saveStoredSession(profile: UserProfile | null): void {
  if (!profile) {
    try {
      window.localStorage.removeItem(KEYS.session);
    } catch {
      // Ignore storage errors
    }
    return;
  }
  safeWrite(KEYS.session, profile);
}

export function getStoredReviews(): Review[] {
  const existing = safeRead<Review[] | null>(KEYS.reviews, null);
  if (existing && Array.isArray(existing) && existing.length > 0) {
    return existing;
  }
  return INITIAL_REVIEWS;
}

export function saveStoredReviews(reviews: Review[]): boolean {
  return safeWrite(KEYS.reviews, reviews);
}

export function getStoredFavorites(): string[] {
  return safeRead<string[]>(KEYS.favorites, ['toyota-fortuner', 'bmw-x5']);
}

export function saveStoredFavorites(ids: string[]): void {
  safeWrite(KEYS.favorites, ids);
}

export function getStoredNotifications(): NotificationItem[] {
  const existing = safeRead<NotificationItem[] | null>(KEYS.notifications, null);
  if (existing && Array.isArray(existing)) {
    return existing;
  }
  return createWelcomeNotifications();
}

export function saveStoredNotifications(items: NotificationItem[]): void {
  safeWrite(KEYS.notifications, items);
}

export function getStoredSettings(): AppSettings {
  return { ...DEFAULT_SETTINGS, ...safeRead<Partial<AppSettings>>(KEYS.settings, {}) };
}

export function saveStoredSettings(settings: AppSettings): void {
  safeWrite(KEYS.settings, settings);
}

export function getStoredViews(): number {
  return safeRead<number>(KEYS.views, 0);
}

export function saveStoredViews(count: number): void {
  safeWrite(KEYS.views, count);
}

export function clearUserLocalData(): void {
  try {
    Object.values(KEYS).forEach((k) => window.localStorage.removeItem(k));
  } catch {
    // Ignore storage errors
  }
}

export async function hashPassword(password: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(`driverate-salt:${password}`);
    const digest = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  let hash = 0;
  for (let i = 0; i < password.length; i += 1) {
    hash = (hash << 5) - hash + password.charCodeAt(i);
    hash |= 0;
  }
  return `fb-${Math.abs(hash)}`;
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'DR';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function compressImageFile(file: File, maxWidth = 540, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose a valid image file.'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not process the selected image.'));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image processing is unavailable in this browser.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
