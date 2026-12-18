import type { ReactNode } from 'react';
import {
  BarChart3,
  Bell,
  CheckCheck,
  Heart,
  Home,
  LayoutGrid,
  LogIn,
  LogOut,
  PlusSquare,
  Scale,
  Star,
  Trash2,
  Trophy,
  User,
  X,
} from 'lucide-react';
import type { AppScreen, NotificationItem, UserProfile } from '../types';
import { BrandLogo } from './BrandLogo';
import { formatRelativeDate } from '../data/vehicles';

interface AppShellProps {
  screen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  onOpenTopRated: () => void;
  onOpenCompare: () => void;
  onOpenFavorites: () => void;
  onOpenMyReviews: () => void;
  onStartRate: () => void;
  onSignOut: () => void;
  user: UserProfile;
  unreadCount: number;
  notifications: NotificationItem[];
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  notifOpen: boolean;
  setNotifOpen: (open: boolean) => void;
  onMarkAllRead: () => void;
  onClearNotifications: () => void;
  onSelectVehicle: (vehicleId: string) => void;
  toast: string | null;
  onDismissToast: () => void;
  hideMobileBottomNav?: boolean;
  children: ReactNode;
}

export function AppShell({
  screen,
  onNavigate,
  onOpenTopRated,
  onOpenCompare,
  onOpenFavorites,
  onOpenMyReviews,
  onStartRate,
  onSignOut,
  user,
  unreadCount,
  notifications,
  drawerOpen,
  setDrawerOpen,
  notifOpen,
  setNotifOpen,
  onMarkAllRead,
  onClearNotifications,
  onSelectVehicle,
  toast,
  onDismissToast,
  hideMobileBottomNav = false,
  children,
}: AppShellProps) {
  const desktopLinks: { id: AppScreen; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'categories', label: 'Categories' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'profile', label: 'Profile' },
  ];

  const isNavActive = (id: AppScreen) => {
    if (screen === id) return true;
    if (id === 'categories' && screen === 'catalog') return true;
    if (id === 'home' && screen === 'detail') return true;
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Desktop strict 3-zone top bar */}
      <header className="hidden lg:block sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0044E9] rounded-lg"
            aria-label="DriveRate Home"
          >
            <BrandLogo tone="light" size="md" />
          </button>

          <nav className="flex items-center gap-7" aria-label="Primary navigation">
            {desktopLinks.map((link) => {
              const active = isNavActive(link.id);
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active ? 'text-[#0044E9] font-semibold' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-[21px] h-0.5 bg-[#0044E9] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onStartRate}
              className="min-h-[40px] px-5 py-2 rounded-full bg-[#0044E9] hover:bg-[#0035BD] active:scale-[0.98] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer"
            >
              Rate a Car
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className={`flex-1 w-full bg-white ${hideMobileBottomNav ? '' : 'pb-20 lg:pb-12'}`}>
        {children}
      </main>

      {/* Quiet desktop footer */}
      <footer className="hidden lg:block border-t border-slate-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-8 py-6 flex items-center justify-between gap-6 text-xs text-slate-500">
          <span>DriveRate · Explore, rate, and compare vehicles with driver reviews.</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenCompare}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Compare cars
            </button>
            <button
              type="button"
              onClick={onOpenTopRated}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Top rated
            </button>
            <button
              type="button"
              onClick={() => onNavigate('splash')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Welcome tour
            </button>
            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              {user.isGuest ? 'Sign in' : 'Switch account'}
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile fixed bottom navigation bar (56px height) */}
      {!hideMobileBottomNav && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/90 pb-safe"
        >
          <div className="grid grid-cols-5 items-center h-14 max-w-lg mx-auto">
            {[
              { id: 'home' as AppScreen, label: 'Home', icon: Home, action: () => onNavigate('home') },
              { id: 'reviews' as AppScreen, label: 'Reviews', icon: Star, action: () => onNavigate('reviews') },
              { id: 'rate' as AppScreen, label: 'Add Review', icon: PlusSquare, action: onStartRate },
              { id: 'analytics' as AppScreen, label: 'Analytics', icon: BarChart3, action: () => onNavigate('analytics') },
              { id: 'profile' as AppScreen, label: 'Profile', icon: User, action: () => onNavigate('profile') },
            ].map((item) => {
              const Icon = item.icon;
              const active =
                item.id === 'home'
                  ? screen === 'home' || screen === 'categories' || screen === 'catalog'
                  : screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                    active ? 'text-[#0044E9]' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'stroke-[2.4]' : 'stroke-[1.8]'}`} />
                  <span className="text-[10px] font-medium whitespace-nowrap leading-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Slide-out mobile navigation drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-72 max-w-[82vw] h-full bg-white flex flex-col justify-between p-5 shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <BrandLogo tone="light" size="sm" />
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close menu"
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 pb-4 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-900 truncate">{user.name}</p>
                <p className="text-xs text-slate-500 truncate mt-0.5">{user.email}</p>
              </div>

              <div className="mt-3 space-y-1">
                {[
                  { label: 'Home', icon: Home, onClick: () => onNavigate('home') },
                  { label: 'Categories', icon: LayoutGrid, onClick: () => onNavigate('categories') },
                  { label: 'Top Rated Cars', icon: Trophy, onClick: onOpenTopRated },
                  { label: 'Compare Cars', icon: Scale, onClick: onOpenCompare },
                  { label: 'My Reviews', icon: Star, onClick: onOpenMyReviews },
                  { label: 'Favorites', icon: Heart, onClick: onOpenFavorites },
                  {
                    label: unreadCount > 0 ? `Notifications (${unreadCount})` : 'Notifications',
                    icon: Bell,
                    onClick: () => setNotifOpen(true),
                  },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <button
                      key={row.label}
                      type="button"
                      onClick={() => {
                        setDrawerOpen(false);
                        row.onClick();
                      }}
                      className="w-full min-h-[46px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium text-slate-700 hover:bg-[#EEF4FF] hover:text-[#0044E9] transition-colors cursor-pointer"
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{row.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-1">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onNavigate('splash');
                }}
                className="w-full min-h-[44px] px-3 rounded-xl text-left text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Replay welcome tour
              </button>
              {user.isGuest ? (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onNavigate('auth');
                  }}
                  className="w-full min-h-[46px] px-3 rounded-xl flex items-center gap-3 text-sm font-semibold text-[#0044E9] hover:bg-[#EEF4FF] transition-colors cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Sign In / Create Account</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onSignOut();
                  }}
                  className="w-full min-h-[46px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Notifications slide-over panel */}
      {notifOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Notifications"
        >
          <button
            type="button"
            aria-label="Close notifications"
            onClick={() => setNotifOpen(false)}
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-sm h-full bg-white flex flex-col shadow-2xl">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">Notifications</h2>
              <button
                type="button"
                onClick={() => setNotifOpen(false)}
                aria-label="Close notifications"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {notifications.length > 0 && (
              <div className="px-5 py-2.5 border-b border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={onMarkAllRead}
                  className="inline-flex items-center gap-1.5 font-medium text-[#0B4CE6] hover:underline cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>Mark all read</span>
                </button>
                <button
                  type="button"
                  onClick={onClearNotifications}
                  className="inline-flex items-center gap-1.5 font-medium text-slate-500 hover:text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear all</span>
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
              {notifications.length === 0 ? (
                <div className="px-6 py-16 text-center">
                  <Bell className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="mt-3 text-sm font-medium text-slate-700">No notifications yet</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Review confirmations and milestone updates appear here.
                  </p>
                </div>
              ) : (
                notifications.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.vehicleId) {
                        setNotifOpen(false);
                        onSelectVehicle(item.vehicleId);
                      }
                    }}
                    className={`w-full text-left px-5 py-4 transition-colors ${
                      item.read ? 'bg-white' : 'bg-[#EEF4FF]/65'
                    } ${item.vehicleId ? 'hover:bg-[#EEF4FF] cursor-pointer' : 'cursor-default'}`}
                  >
                    <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.body}</p>
                    <p className="mt-2 text-[11px] text-slate-400">
                      {formatRelativeDate(item.createdAt)}
                      {!item.read && ' · Unread'}
                    </p>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Subtle toast feedback */}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-md pointer-events-none">
          <div
            role="status"
            className="pointer-events-auto rounded-2xl bg-slate-900 text-white px-4 py-3 text-sm font-medium flex items-center justify-between gap-3 shadow-xl"
          >
            <span>{toast}</span>
            <button
              type="button"
              onClick={onDismissToast}
              aria-label="Dismiss notification"
              className="text-slate-300 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
