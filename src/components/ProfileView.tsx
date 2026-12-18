import { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Camera,
  ChevronRight,
  Heart,
  HelpCircle,
  Info,
  LogIn,
  LogOut,
  Pencil,
  Settings,
  Star,
  Trash2,
} from 'lucide-react';
import {
  computeVehicleRating,
  formatCompactCount,
  formatPrice,
  formatRelativeDate,
} from '../data/vehicles';
import { AVATAR_COLORS, compressImageFile, getInitials } from '../utils/storage';
import type {
  AppSettings,
  CurrencyCode,
  NotificationItem,
  ProfileSubView,
  Review,
  UserProfile,
  Vehicle,
} from '../types';
import { BrandLogo } from './BrandLogo';
import { StarDisplay } from './StarRating';
import { VehicleVisual } from './VehicleVisual';

interface ProfileViewProps {
  user: UserProfile;
  subView: ProfileSubView;
  setSubView: (view: ProfileSubView) => void;
  reviews: Review[];
  vehicles: Vehicle[];
  favorites: string[];
  notifications: NotificationItem[];
  settings: AppSettings;
  viewsCount: number;
  onBackHome: () => void;
  onUpdateProfile: (patch: { name: string; avatarColor: string; avatarDataUrl?: string }) => void;
  onUpdateSettings: (next: AppSettings) => void;
  onResetAllData: () => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onReplayTour: () => void;
  onSelectVehicle: (vehicleId: string) => void;
  onToggleFavorite: (vehicleId: string) => void;
  onEditReview: (review: Review) => void;
  onDeleteReview: (reviewId: string) => void;
  onMarkAllRead: () => void;
  onStartRate: () => void;
  onShowToast: (msg: string) => void;
}

const AVATAR_BG_CLASS: Record<string, string> = {
  '#0B4CE6': 'bg-[#0B4CE6]',
  '#1D4ED8': 'bg-[#1D4ED8]',
  '#0369A1': 'bg-[#0369A1]',
  '#0F766E': 'bg-[#0F766E]',
  '#334155': 'bg-[#334155]',
  '#4338CA': 'bg-[#4338CA]',
};

const FAQ_ITEMS = [
  {
    q: 'Where are my reviews, favorites, and account saved?',
    a: 'All profile details, saved cars, reviews, and uploaded photos are stored locally in your browser on this device. Clearing browser storage resets your data.',
  },
  {
    q: 'Can I edit or delete a review after posting?',
    a: 'Yes. Open My Reviews from your profile or find your review inside the vehicle page to update the rating, text, or photo, or remove it completely.',
  },
  {
    q: 'How do I change prices between PKR, INR, and USD?',
    a: 'Open Settings from your profile and select your preferred display currency. Prices across the catalog, vehicle details, and comparison view update immediately.',
  },
  {
    q: 'How do I compare two vehicles side by side?',
    a: 'Go to the Analytics tab and switch to Compare Cars, or tap the Compare button directly on any vehicle detail page.',
  },
];

export function ProfileView({
  user,
  subView,
  setSubView,
  reviews,
  vehicles,
  favorites,
  notifications,
  settings,
  viewsCount,
  onBackHome,
  onUpdateProfile,
  onUpdateSettings,
  onResetAllData,
  onOpenAuth,
  onSignOut,
  onReplayTour,
  onSelectVehicle,
  onToggleFavorite,
  onEditReview,
  onDeleteReview,
  onMarkAllRead,
  onStartRate,
  onShowToast,
}: ProfileViewProps) {
  const [editName, setEditName] = useState(user.name);
  const [editColor, setEditColor] = useState(user.avatarColor);
  const [editAvatar, setEditAvatar] = useState<string | undefined>(user.avatarDataUrl);
  const [feedbackText, setFeedbackText] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const myReviews = useMemo(
    () =>
      reviews
        .filter((r) => r.isUserCreated && r.authorId === user.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [reviews, user.id]
  );

  const favoriteVehicles = useMemo(
    () => vehicles.filter((v) => favorites.includes(v.id)),
    [vehicles, favorites]
  );

  const vehicleMap = useMemo(() => new Map(vehicles.map((v) => [v.id, v])), [vehicles]);

  const overallRating = useMemo(() => {
    if (myReviews.length === 0) return null;
    const sum = myReviews.reduce((acc, r) => acc + r.rating, 0);
    return sum / myReviews.length;
  }, [myReviews]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const openEditProfile = () => {
    setEditName(user.name);
    setEditColor(user.avatarColor);
    setEditAvatar(user.avatarDataUrl);
    setSubView('edit-profile');
  };

  const handleAvatarFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 256, 0.78);
      setEditAvatar(dataUrl);
    } catch {
      onShowToast('Could not read the selected image.');
    } finally {
      e.target.value = '';
    }
  };

  const avatarBg = AVATAR_BG_CLASS[user.avatarColor] ?? 'bg-[#0B4CE6]';

  if (subView !== 'main') {
    const titles: Record<Exclude<ProfileSubView, 'main'>, string> = {
      'my-reviews': 'My Reviews',
      favorites: 'Favorites',
      notifications: 'Notifications',
      settings: 'Settings',
      'edit-profile': 'Edit Profile',
      help: 'Help & Support',
      about: 'About DriveRate',
    };

    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-6 pt-4 lg:pt-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSubView('main')}
              aria-label="Back to profile"
              className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full text-slate-700 hover:bg-slate-200/70 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {titles[subView]}
            </h1>
          </div>
          {subView === 'notifications' && unreadCount > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="text-xs font-semibold text-[#0B4CE6] hover:underline cursor-pointer"
            >
              Mark all read
            </button>
          )}
        </div>

        {subView === 'my-reviews' && (
          <div className="space-y-4">
            {myReviews.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200/80 px-6 py-14 text-center">
                <Star className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="mt-3 text-base font-semibold text-slate-900">
                  You have not posted a review yet
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Share an honest review on any vehicle you have driven.
                </p>
                <button
                  type="button"
                  onClick={onStartRate}
                  className="mt-5 min-h-[44px] px-6 rounded-full bg-[#0B4CE6] text-white text-sm font-semibold hover:bg-[#083BC0] cursor-pointer"
                >
                  Write your first review
                </button>
              </div>
            ) : (
              myReviews.map((rev) => {
                const car = vehicleMap.get(rev.vehicleId);
                return (
                  <article
                    key={rev.id}
                    className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      {car ? (
                        <button
                          type="button"
                          onClick={() => onSelectVehicle(car.id)}
                          className="text-left group cursor-pointer"
                        >
                          <p className="font-display text-base font-bold text-slate-900 group-hover:text-[#0B4CE6]">
                            {car.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {formatRelativeDate(rev.createdAt)}
                          </p>
                        </button>
                      ) : (
                        <p className="text-xs text-slate-500">{formatRelativeDate(rev.createdAt)}</p>
                      )}
                      <StarDisplay rating={rev.rating} size="sm" />
                    </div>
                    {rev.title && (
                      <h2 className="text-sm font-semibold text-slate-900">{rev.title}</h2>
                    )}
                    <p className="text-sm text-slate-700 leading-relaxed">{rev.comment}</p>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEditReview(rev)}
                        className="min-h-[36px] px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteReview(rev.id)}
                        className="min-h-[36px] px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}

        {subView === 'favorites' && (
          <div className="space-y-3">
            {favoriteVehicles.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200/80 px-6 py-14 text-center">
                <Heart className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="mt-3 text-base font-semibold text-slate-900">No saved vehicles</p>
                <p className="mt-1 text-sm text-slate-500">
                  Tap the heart icon on any car to bookmark it here.
                </p>
              </div>
            ) : (
              favoriteVehicles.map((car) => {
                const rating = computeVehicleRating(car, reviews);
                return (
                  <div
                    key={car.id}
                    className="rounded-2xl bg-white border border-slate-200/80 p-3 flex items-center gap-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(car.id)}
                      className="flex-1 flex items-center gap-3.5 text-left min-w-0 cursor-pointer"
                    >
                      <VehicleVisual
                        vehicle={car}
                        compact
                        className="w-24 h-18 rounded-xl shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-base font-bold text-slate-900 truncate">
                          {car.name}
                        </p>
                        <p className="text-xs text-slate-500 truncate">
                          {car.subtitle} <span aria-hidden="true">·</span>{' '}
                          <span className="tabular-nums">{car.year}</span>
                        </p>
                        <p className="mt-1 text-xs font-semibold text-slate-800 tabular-nums">
                          ★ {rating.average.toFixed(1)} · {formatPrice(car, settings.currency)}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(car.id)}
                      aria-label={`Remove ${car.name} from favorites`}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full hover:bg-rose-50 cursor-pointer"
                    >
                      <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

        {subView === 'notifications' && (
          <div className="rounded-2xl bg-white border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            {notifications.length === 0 ? (
              <div className="px-6 py-14 text-center">
                <Bell className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="mt-3 text-sm font-medium text-slate-700">No notifications</p>
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={`px-5 py-4 ${n.read ? 'bg-white' : 'bg-[#EEF4FF]/60'}`}
                >
                  <p className="text-sm font-semibold text-slate-900">{n.title}</p>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{n.body}</p>
                  <p className="mt-2 text-[11px] text-slate-400">
                    {formatRelativeDate(n.createdAt)}
                    {!n.read && ' · Unread'}
                  </p>
                </div>
              ))
            )}
          </div>
        )}

        {subView === 'settings' && (
          <div className="rounded-2xl bg-white border border-slate-200/80 divide-y divide-slate-100">
            <div className="p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Display currency</p>
                <p className="text-xs text-slate-500">Used for vehicle pricing across DriveRate.</p>
              </div>
              <div className="inline-flex items-center p-1 rounded-xl bg-slate-100">
                {(['PKR', 'INR', 'USD'] as CurrencyCode[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, currency: code })}
                    className={`min-h-[36px] px-3.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      settings.currency === code
                        ? 'bg-white text-[#0B4CE6] shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Review activity alerts</p>
                <p className="text-xs text-slate-500">Show confirmation alerts when publishing.</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={settings.reviewReminders}
                onClick={() =>
                  onUpdateSettings({ ...settings, reviewReminders: !settings.reviewReminders })
                }
                className={`w-12 h-7 rounded-full transition-colors p-1 flex items-center cursor-pointer ${
                  settings.reviewReminders ? 'bg-[#0B4CE6] justify-end' : 'bg-slate-300 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
              </button>
            </div>

            <div className="p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">Welcome tour</p>
                <p className="text-xs text-slate-500">View the splash and onboarding screens again.</p>
              </div>
              <button
                type="button"
                onClick={onReplayTour}
                className="min-h-[40px] px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Replay tour
              </button>
            </div>

            <div className="p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-red-700">Reset local data</p>
                  <p className="text-xs text-slate-500">
                    Removes local accounts, submitted reviews, and saved favorites on this device.
                  </p>
                </div>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="min-h-[40px] px-4 rounded-xl border border-red-200 text-xs font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    Reset data
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="min-h-[38px] px-3 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmReset(false);
                        onResetAllData();
                      }}
                      className="min-h-[38px] px-3.5 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700 cursor-pointer"
                    >
                      Confirm reset
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {subView === 'edit-profile' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!editName.trim()) return;
              onUpdateProfile({
                name: editName.trim(),
                avatarColor: editColor,
                avatarDataUrl: editAvatar,
              });
              setSubView('main');
            }}
            className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-6"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                {editAvatar ? (
                  <img
                    src={editAvatar}
                    alt="Profile preview"
                    className="w-24 h-24 rounded-full object-cover border-2 border-slate-200"
                  />
                ) : (
                  <div
                    className={`w-24 h-24 rounded-full ${
                      AVATAR_BG_CLASS[editColor] ?? 'bg-[#0B4CE6]'
                    } text-white font-display text-2xl font-bold flex items-center justify-center`}
                  >
                    {getInitials(editName)}
                  </div>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  aria-label="Upload profile photo"
                  className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center border-2 border-white cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              {editAvatar && (
                <button
                  type="button"
                  onClick={() => setEditAvatar(undefined)}
                  className="text-xs font-medium text-slate-500 hover:text-red-600 cursor-pointer"
                >
                  Remove photo
                </button>
              )}
            </div>

            <div>
              <label htmlFor="edit-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                Display name
              </label>
              <input
                id="edit-name"
                type="text"
                required
                maxLength={48}
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full min-h-[46px] px-4 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#0B4CE6] focus:outline-none"
              />
            </div>

            <div>
              <p className="text-xs font-medium text-slate-700 mb-2">Avatar color</p>
              <div className="flex items-center gap-3">
                {AVATAR_COLORS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Select color ${hex}`}
                    onClick={() => setEditColor(hex)}
                    className={`w-9 h-9 rounded-full ${AVATAR_BG_CLASS[hex]} cursor-pointer transition-transform ${
                      editColor === hex ? 'ring-2 ring-offset-2 ring-slate-900 scale-105' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] rounded-full bg-[#0B4CE6] hover:bg-[#083BC0] text-white font-semibold text-sm cursor-pointer"
            >
              Save Profile
            </button>
          </form>
        )}

        {subView === 'help' && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200/80 divide-y divide-slate-100">
              {FAQ_ITEMS.map((item) => (
                <div key={item.q} className="p-5">
                  <h2 className="text-sm font-semibold text-slate-900">{item.q}</h2>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!feedbackText.trim()) return;
                setFeedbackText('');
                onShowToast('Thanks for your feedback — noted locally.');
              }}
              className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3"
            >
              <h2 className="font-display text-base font-bold text-slate-900">Send feedback</h2>
              <textarea
                rows={3}
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder="Tell us which vehicle or feature you would like to see next..."
                className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#0B4CE6] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[42px] px-5 rounded-full bg-[#0B4CE6] hover:bg-[#083BC0] text-white text-sm font-semibold cursor-pointer"
              >
                Submit note
              </button>
            </form>
          </div>
        )}

        {subView === 'about' && (
          <div className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 text-center space-y-4">
            <div className="flex justify-center">
              <BrandLogo tone="light" size="lg" layout="stacked" />
            </div>
            <p className="text-sm font-medium text-[#0B4CE6]">Explore. Rate. Drive Better.</p>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
              DriveRate helps drivers discover vehicles, inspect verified specification sheets,
              compare models side by side, and share candid ownership reviews across SUV, sedan,
              hatchback, electric, luxury, and sports categories.
            </p>
            <p className="text-xs text-slate-400">
              {vehicles.length} vehicles indexed · Local device storage mode
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={onReplayTour}
                className="min-h-[42px] px-5 rounded-full border border-slate-200 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer"
              >
                Replay welcome tour
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  const menuRows = [
    {
      label: 'My Reviews',
      meta: String(myReviews.length),
      icon: Star,
      onClick: () => setSubView('my-reviews'),
    },
    {
      label: 'Favorites',
      meta: String(favoriteVehicles.length),
      icon: Heart,
      onClick: () => setSubView('favorites'),
    },
    {
      label: 'Notifications',
      meta: unreadCount > 0 ? `${unreadCount} unread` : '',
      icon: Bell,
      onClick: () => setSubView('notifications'),
    },
    {
      label: 'Settings',
      meta: settings.currency,
      icon: Settings,
      onClick: () => setSubView('settings'),
    },
    {
      label: 'Help & Support',
      meta: '',
      icon: HelpCircle,
      onClick: () => setSubView('help'),
    },
    {
      label: 'About DriveRate',
      meta: '',
      icon: Info,
      onClick: () => setSubView('about'),
    },
  ];

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-6 pt-4 lg:pt-8 space-y-6 bg-white">
      {/* Centered header matching Screen 8 */}
      <div className="grid grid-cols-[44px_1fr_44px] items-center">
        <button
          type="button"
          onClick={onBackHome}
          aria-label="Back to home"
          className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full text-slate-900 hover:bg-slate-100 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-center font-display text-xl sm:text-2xl font-bold text-slate-950">
          My Profile
        </h1>
        <button
          type="button"
          onClick={() => setSubView('settings')}
          aria-label="Open settings"
          className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-full text-slate-900 hover:bg-slate-100 cursor-pointer justify-self-end"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* Avatar & identity */}
      <div className="flex flex-col items-center text-center pt-1">
        <div className="relative">
          {user.avatarDataUrl ? (
            <img
              src={user.avatarDataUrl}
              alt={user.name}
              className="w-28 h-28 rounded-full object-cover ring-4 ring-[#BFE0FF]"
            />
          ) : (
            <div
              className={`w-28 h-28 rounded-full ${avatarBg} text-white font-display text-3xl font-bold flex items-center justify-center ring-4 ring-[#BFE0FF]`}
            >
              {getInitials(user.name)}
            </div>
          )}
          <button
            type="button"
            onClick={openEditProfile}
            aria-label="Edit profile"
            className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-white text-slate-900 border border-slate-200 flex items-center justify-center shadow-md hover:bg-slate-50 cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
          </button>
        </div>

        <h2 className="mt-3.5 font-display text-xl font-bold text-slate-950">{user.name}</h2>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">{user.email}</p>

        {user.isGuest && (
          <button
            type="button"
            onClick={onOpenAuth}
            className="mt-4 min-h-[42px] px-5 rounded-full bg-[#0044E9] hover:bg-[#0035BD] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In / Create Account</span>
          </button>
        )}
      </div>

      {/* 3 stat tiles matching Screen 8 */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-white border border-slate-100 shadow-sm py-4 px-3 text-center">
          <p className="font-display text-xl font-bold text-slate-950 tabular-nums">
            {myReviews.length}
          </p>
          <p className="mt-0.5 text-xs font-medium text-slate-500">Reviews</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-100 shadow-sm py-4 px-3 text-center">
          <p className="font-display text-xl font-bold text-slate-950 tabular-nums">
            {formatCompactCount(viewsCount)}
          </p>
          <p className="mt-0.5 text-xs font-medium text-slate-500">Views</p>
        </div>
        <div className="rounded-2xl bg-white border border-slate-100 shadow-sm py-4 px-3 text-center">
          <p className="text-[11px] font-medium text-slate-500 leading-tight">Overall Rating</p>
          <p className="mt-1 font-display text-lg font-bold text-slate-950 tabular-nums inline-flex items-center justify-center gap-1">
            {overallRating !== null ? (
              <>
                <span>{overallRating.toFixed(1)}</span>
                <Star className="w-4 h-4 fill-[#FFC107] text-[#FFC107]" />
              </>
            ) : (
              '—'
            )}
          </p>
        </div>
      </div>

      {/* Menu rows */}
      <div className="divide-y divide-slate-100 border-t border-b border-slate-100">
        {menuRows.map((row) => {
          const Icon = row.icon;
          return (
            <button
              key={row.label}
              type="button"
              onClick={row.onClick}
              className="w-full min-h-[58px] px-2 flex items-center justify-between gap-3 hover:bg-[#F4F7FE] rounded-xl transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <Icon className="w-5 h-5 text-slate-800 shrink-0" />
                <span className="text-sm sm:text-base font-medium text-slate-900 truncate">
                  {row.label}
                </span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {row.meta && (
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {row.meta}
                  </span>
                )}
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </button>
          );
        })}

        {!user.isGuest && (
          <button
            type="button"
            onClick={onSignOut}
            className="w-full min-h-[58px] px-2 flex items-center justify-between gap-3 hover:bg-red-50/70 rounded-xl transition-colors text-left text-red-600 cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <LogOut className="w-5 h-5 shrink-0" />
              <span className="text-sm sm:text-base font-medium">Sign Out</span>
            </div>
            <ChevronRight className="w-4 h-4 text-red-400" />
          </button>
        )}
      </div>
    </div>
  );
}
