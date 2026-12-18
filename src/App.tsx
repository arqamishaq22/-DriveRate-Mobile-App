import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { INITIAL_REVIEWS, VEHICLES } from './data/vehicles';
import {
  DEFAULT_SETTINGS,
  clearUserLocalData,
  createGuestProfile,
  createWelcomeNotifications,
  getHasOnboarded,
  getStoredAccounts,
  getStoredFavorites,
  getStoredNotifications,
  getStoredReviews,
  getStoredSession,
  getStoredSettings,
  getStoredViews,
  hashPassword,
  saveStoredAccounts,
  saveStoredFavorites,
  saveStoredNotifications,
  saveStoredReviews,
  saveStoredSession,
  saveStoredSettings,
  saveStoredViews,
  setHasOnboarded,
} from './utils/storage';
import type {
  AppScreen,
  AppSettings,
  CategoryFilter,
  NotificationItem,
  ProfileSubView,
  Review,
  SortOption,
  UserProfile,
} from './types';
import { AppShell } from './components/AppShell';
import { OnboardingFlow } from './components/OnboardingFlow';
import { HomeView } from './components/HomeView';
import { CategoriesView } from './components/CategoriesView';
import { VehicleDetailView } from './components/VehicleDetailView';
import { RateReviewView } from './components/RateReviewView';
import { ReviewsFeedView } from './components/ReviewsFeedView';
import { AnalyticsView } from './components/AnalyticsView';
import { ProfileView } from './components/ProfileView';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>(() =>
    getHasOnboarded() ? 'home' : 'splash'
  );
  const [returnScreen, setReturnScreen] = useState<AppScreen>('home');

  const [user, setUser] = useState<UserProfile>(
    () => getStoredSession() ?? createGuestProfile()
  );
  const [reviews, setReviews] = useState<Review[]>(() => getStoredReviews());
  const [favorites, setFavorites] = useState<string[]>(() => getStoredFavorites());
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    getStoredNotifications()
  );
  const [settings, setSettings] = useState<AppSettings>(() => getStoredSettings());
  const [viewsCount, setViewsCount] = useState<number>(() => getStoredViews());

  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(VEHICLES[0].id);
  const [detailInitialTab, setDetailInitialTab] = useState<
    'overview' | 'specification' | 'reviews'
  >('overview');
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  const [catalogFilter, setCatalogFilter] = useState<CategoryFilter | 'All'>('All');
  const [catalogSort, setCatalogSort] = useState<SortOption>('rating');
  const [catalogTopRated, setCatalogTopRated] = useState(false);

  const [analyticsMode, setAnalyticsMode] = useState<'insights' | 'compare'>('insights');
  const [compareSeedId, setCompareSeedId] = useState<string | undefined>(undefined);

  const [profileSubView, setProfileSubView] = useState<ProfileSubView>('main');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) {
      window.clearTimeout(toastTimer.current);
    }
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const navigate = useCallback((next: AppScreen) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const pushNotification = useCallback(
    (title: string, body: string, vehicleId?: string) => {
      if (!settings.reviewReminders) return;
      setNotifications((prev) => {
        const next: NotificationItem[] = [
          {
            id: `n-${Date.now()}`,
            title,
            body,
            createdAt: new Date().toISOString(),
            read: false,
            vehicleId,
          },
          ...prev,
        ].slice(0, 30);
        saveStoredNotifications(next);
        return next;
      });
    },
    [settings.reviewReminders]
  );

  const handleCompleteOnboarding = (goTo: 'auth' | 'home') => {
    setHasOnboarded(true);
    navigate(goTo);
  };

  const handleSignIn = async (email: string, password: string): Promise<string | null> => {
    const normalized = email.trim().toLowerCase();
    const accounts = getStoredAccounts();
    const match = accounts.find((a) => a.email === normalized);
    if (!match) {
      return 'No local account found for that email. Try creating an account first.';
    }
    const hash = await hashPassword(password);
    if (hash !== match.passwordHash) {
      return 'Incorrect password. Please try again or reset your password.';
    }
    const profile: UserProfile = {
      id: match.id,
      name: match.name,
      email: match.email,
      avatarColor: match.avatarColor,
      avatarDataUrl: match.avatarDataUrl,
      isGuest: false,
      joinedAt: match.joinedAt,
    };
    setUser(profile);
    saveStoredSession(profile);
    setHasOnboarded(true);
    showToast(`Signed in as ${profile.name}`);
    navigate('home');
    return null;
  };

  const handleSignUp = async (
    name: string,
    email: string,
    password: string
  ): Promise<string | null> => {
    const normalized = email.trim().toLowerCase();
    const cleanName = name.trim();
    if (!cleanName) return 'Please enter your name.';
    const accounts = getStoredAccounts();
    if (accounts.some((a) => a.email === normalized)) {
      return 'An account with this email already exists on this device. Sign in instead.';
    }
    const passwordHash = await hashPassword(password);
    const createdAt = new Date().toISOString();
    const id = `user-${Date.now()}`;
    const newAccount = {
      id,
      name: cleanName,
      email: normalized,
      passwordHash,
      avatarColor: '#0B4CE6',
      joinedAt: createdAt,
    };
    saveStoredAccounts([...accounts, newAccount]);
    const profile: UserProfile = {
      id,
      name: cleanName,
      email: normalized,
      avatarColor: '#0B4CE6',
      isGuest: false,
      joinedAt: createdAt,
    };
    setUser(profile);
    saveStoredSession(profile);
    setHasOnboarded(true);
    showToast(`Welcome to DriveRate, ${cleanName}`);
    navigate('home');
    return null;
  };

  const handleResetPassword = async (
    email: string,
    newPassword: string
  ): Promise<string | null> => {
    const normalized = email.trim().toLowerCase();
    const accounts = getStoredAccounts();
    const idx = accounts.findIndex((a) => a.email === normalized);
    if (idx === -1) {
      return 'No local account found for that email address.';
    }
    const passwordHash = await hashPassword(newPassword);
    const updated = [...accounts];
    updated[idx] = { ...updated[idx], passwordHash };
    saveStoredAccounts(updated);
    return null;
  };

  const handleSignOut = () => {
    const guest = createGuestProfile();
    setUser(guest);
    saveStoredSession(null);
    setProfileSubView('main');
    showToast('Signed out. Browsing as guest.');
    navigate('auth');
  };

  const handleSelectVehicle = (
    vehicleId: string,
    tab: 'overview' | 'specification' | 'reviews' = 'overview'
  ) => {
    if (screen !== 'detail' && screen !== 'rate') {
      setReturnScreen(screen);
    }
    setSelectedVehicleId(vehicleId);
    setDetailInitialTab(tab);
    setViewsCount((prev) => {
      const next = prev + 1;
      saveStoredViews(next);
      return next;
    });
    navigate('detail');
  };

  const handleToggleFavorite = (vehicleId: string) => {
    const car = VEHICLES.find((v) => v.id === vehicleId);
    setFavorites((prev) => {
      const exists = prev.includes(vehicleId);
      const next = exists ? prev.filter((id) => id !== vehicleId) : [vehicleId, ...prev];
      saveStoredFavorites(next);
      if (car) {
        showToast(exists ? `Removed ${car.name} from favorites` : `Saved ${car.name} to favorites`);
      }
      return next;
    });
  };

  const handleShareVehicle = async (vehicle: (typeof VEHICLES)[number]) => {
    const text = `Check out the ${vehicle.year} ${vehicle.name} (${vehicle.subtitle}) on DriveRate.`;
    try {
      if (navigator.share) {
        await navigator.share({ title: vehicle.name, text, url: window.location.href });
        return;
      }
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${text} ${window.location.href}`);
        showToast(`Copied ${vehicle.name} link to clipboard`);
        return;
      }
    } catch {
      // Fall through if share was dismissed
    }
    showToast(`${vehicle.name} details ready to share`);
  };

  const handleStartRate = (vehicleId?: string) => {
    if (screen !== 'rate') {
      setReturnScreen(screen);
    }
    setEditingReview(null);
    if (vehicleId) setSelectedVehicleId(vehicleId);
    navigate('rate');
  };

  const handleEditReview = (review: Review) => {
    setReturnScreen(screen);
    setEditingReview(review);
    setSelectedVehicleId(review.vehicleId);
    navigate('rate');
  };

  const handleSubmitReview = (payload: {
    reviewId?: string;
    vehicleId: string;
    rating: number;
    title: string;
    comment: string;
    photoDataUrl?: string;
  }) => {
    const car = VEHICLES.find((v) => v.id === payload.vehicleId);
    let next: Review[];
    let targetId: string;

    if (payload.reviewId) {
      targetId = payload.reviewId;
      next = reviews.map((r) =>
        r.id === payload.reviewId
          ? {
              ...r,
              rating: payload.rating,
              title: payload.title,
              comment: payload.comment,
              photoDataUrl: payload.photoDataUrl,
            }
          : r
      );
    } else {
      targetId = `rev-${Date.now()}`;
      const created: Review = {
        id: targetId,
        vehicleId: payload.vehicleId,
        authorId: user.id,
        authorName: user.name,
        rating: payload.rating,
        title: payload.title,
        comment: payload.comment,
        createdAt: new Date().toISOString(),
        helpfulBy: [],
        baseHelpfulCount: 0,
        photoDataUrl: payload.photoDataUrl,
        isUserCreated: true,
      };
      next = [created, ...reviews];
    }

    const savedOk = saveStoredReviews(next);
    if (!savedOk && payload.photoDataUrl) {
      next = next.map((r) => (r.id === targetId ? { ...r, photoDataUrl: undefined } : r));
      saveStoredReviews(next);
    }
    setReviews(next);

    if (!payload.reviewId && car) {
      pushNotification(
        `Review published for ${car.name}`,
        `You rated the ${car.name} ${payload.rating} out of 5 stars.`,
        car.id
      );
    }

    setEditingReview(null);
    showToast(
      !savedOk
        ? 'Review saved without photo because browser storage is nearly full.'
        : payload.reviewId
        ? 'Review updated.'
        : `Thanks! Your review for ${car?.name ?? 'this car'} is live.`
    );
    setSelectedVehicleId(payload.vehicleId);
    setDetailInitialTab('reviews');
    navigate('detail');
  };

  const handleDeleteReview = (reviewId: string) => {
    setReviews((prev) => {
      const next = prev.filter((r) => r.id !== reviewId);
      saveStoredReviews(next);
      return next;
    });
    showToast('Review deleted.');
  };

  const handleToggleHelpful = (reviewId: string) => {
    setReviews((prev) => {
      const next = prev.map((r) => {
        if (r.id !== reviewId) return r;
        const already = r.helpfulBy.includes(user.id);
        return {
          ...r,
          helpfulBy: already
            ? r.helpfulBy.filter((id) => id !== user.id)
            : [...r.helpfulBy, user.id],
        };
      });
      saveStoredReviews(next);
      return next;
    });
  };

  const handleUpdateProfile = (patch: {
    name: string;
    avatarColor: string;
    avatarDataUrl?: string;
  }) => {
    const updated: UserProfile = {
      ...user,
      name: patch.name,
      avatarColor: patch.avatarColor,
      avatarDataUrl: patch.avatarDataUrl,
    };
    setUser(updated);
    saveStoredSession(updated);
    if (!user.isGuest) {
      const accounts = getStoredAccounts().map((a) =>
        a.id === user.id
          ? {
              ...a,
              name: patch.name,
              avatarColor: patch.avatarColor,
              avatarDataUrl: patch.avatarDataUrl,
            }
          : a
      );
      saveStoredAccounts(accounts);
    }
    if (patch.name !== user.name) {
      setReviews((prev) => {
        const next = prev.map((r) =>
          r.isUserCreated && r.authorId === user.id ? { ...r, authorName: patch.name } : r
        );
        saveStoredReviews(next);
        return next;
      });
    }
    showToast('Profile updated.');
  };

  const handleUpdateSettings = (next: AppSettings) => {
    setSettings(next);
    saveStoredSettings(next);
    showToast(`Settings saved (${next.currency}).`);
  };

  const handleResetAllData = () => {
    clearUserLocalData();
    setUser(createGuestProfile());
    setReviews(INITIAL_REVIEWS);
    setFavorites(['toyota-fortuner', 'bmw-x5']);
    setNotifications(createWelcomeNotifications());
    setSettings(DEFAULT_SETTINGS);
    setViewsCount(0);
    setProfileSubView('main');
    setHasOnboarded(true);
    showToast('All local DriveRate data has been reset.');
    navigate('home');
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, read: true }));
      saveStoredNotifications(next);
      return next;
    });
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    saveStoredNotifications([]);
  };

  const openCategoryCatalog = (
    filter: CategoryFilter | 'All',
    sort: SortOption = 'rating',
    topRated = false
  ) => {
    setCatalogFilter(filter);
    setCatalogSort(sort);
    setCatalogTopRated(topRated);
    navigate('catalog');
  };

  const openCompare = (vehicleId?: string) => {
    setAnalyticsMode('compare');
    setCompareSeedId(vehicleId);
    navigate('analytics');
  };

  const totalBaseRatings = useMemo(
    () =>
      VEHICLES.reduce((sum, v) => sum + v.baseReviewCount, 0) +
      reviews.filter((r) => r.isUserCreated).length,
    [reviews]
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (screen === 'splash' || screen === 'onboarding' || screen === 'auth') {
    return (
      <OnboardingFlow
        screen={screen}
        onNavigate={navigate}
        onCompleteOnboarding={handleCompleteOnboarding}
        onSignIn={handleSignIn}
        onSignUp={handleSignUp}
        onResetPassword={handleResetPassword}
        onContinueGuest={() => {
          setHasOnboarded(true);
          navigate('home');
        }}
        totalVehicles={VEHICLES.length}
        totalReviews={totalBaseRatings}
      />
    );
  }

  const selectedVehicle = VEHICLES.find((v) => v.id === selectedVehicleId) ?? VEHICLES[0];

  return (
    <AppShell
      screen={screen}
      onNavigate={(next) => {
        if (next === 'profile') setProfileSubView('main');
        if (next === 'analytics') setAnalyticsMode('insights');
        navigate(next);
      }}
      onOpenTopRated={() => openCategoryCatalog('All', 'rating', true)}
      onOpenCompare={() => openCompare()}
      onOpenFavorites={() => {
        setProfileSubView('favorites');
        navigate('profile');
      }}
      onOpenMyReviews={() => {
        setProfileSubView('my-reviews');
        navigate('profile');
      }}
      onStartRate={() => handleStartRate()}
      onSignOut={handleSignOut}
      user={user}
      unreadCount={unreadCount}
      notifications={notifications}
      drawerOpen={drawerOpen}
      setDrawerOpen={setDrawerOpen}
      notifOpen={notifOpen}
      setNotifOpen={setNotifOpen}
      onMarkAllRead={handleMarkAllRead}
      onClearNotifications={handleClearNotifications}
      onSelectVehicle={(id) => handleSelectVehicle(id)}
      toast={toast}
      onDismissToast={() => setToast(null)}
      hideMobileBottomNav={screen === 'detail'}
    >
      {screen === 'home' && (
        <HomeView
          vehicles={VEHICLES}
          reviews={reviews}
          favorites={favorites}
          currency={settings.currency}
          user={user}
          unreadCount={unreadCount}
          onOpenDrawer={() => setDrawerOpen(true)}
          onOpenNotifications={() => setNotifOpen(true)}
          onSelectVehicle={(id) => handleSelectVehicle(id)}
          onToggleFavorite={handleToggleFavorite}
          onOpenCategories={() => navigate('categories')}
          onOpenCategory={(f, s) => openCategoryCatalog(f, s, false)}
          onOpenCompare={() => openCompare()}
        />
      )}

      {(screen === 'categories' || screen === 'catalog') && (
        <CategoriesView
          mode={screen}
          vehicles={VEHICLES}
          reviews={reviews}
          favorites={favorites}
          currency={settings.currency}
          activeFilter={catalogFilter}
          activeSort={catalogSort}
          topRatedOnly={catalogTopRated}
          onBack={() => navigate(screen === 'catalog' ? 'categories' : 'home')}
          onSelectCategory={openCategoryCatalog}
          onSelectVehicle={(id) => handleSelectVehicle(id)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {screen === 'detail' && (
        <VehicleDetailView
          key={`${selectedVehicle.id}-${detailInitialTab}`}
          vehicle={selectedVehicle}
          allReviews={reviews}
          isFavorite={favorites.includes(selectedVehicle.id)}
          currency={settings.currency}
          currentUserId={user.id}
          initialTab={detailInitialTab}
          onBack={() => navigate(returnScreen === 'detail' ? 'home' : returnScreen)}
          onToggleFavorite={handleToggleFavorite}
          onShare={handleShareVehicle}
          onRateVehicle={(id) => handleStartRate(id)}
          onCompareVehicle={(id) => openCompare(id)}
          onToggleHelpful={handleToggleHelpful}
          onEditReview={handleEditReview}
          onDeleteReview={handleDeleteReview}
        />
      )}

      {screen === 'rate' && (
        <RateReviewView
          key={editingReview ? editingReview.id : selectedVehicle.id}
          vehicles={VEHICLES}
          initialVehicleId={selectedVehicle.id}
          editingReview={editingReview}
          onBack={() => {
            setEditingReview(null);
            navigate(returnScreen === 'rate' ? 'home' : returnScreen);
          }}
          onSubmit={handleSubmitReview}
        />
      )}

      {screen === 'reviews' && (
        <ReviewsFeedView
          reviews={reviews}
          vehicles={VEHICLES}
          currentUserId={user.id}
          onSelectVehicle={(id) => handleSelectVehicle(id)}
          onToggleHelpful={handleToggleHelpful}
          onEditReview={handleEditReview}
          onDeleteReview={handleDeleteReview}
          onStartRate={() => handleStartRate()}
        />
      )}

      {screen === 'analytics' && (
        <AnalyticsView
          key={`${analyticsMode}-${compareSeedId ?? 'none'}`}
          vehicles={VEHICLES}
          reviews={reviews}
          currency={settings.currency}
          initialMode={analyticsMode}
          initialCompareId={compareSeedId}
          onSelectVehicle={(id) => handleSelectVehicle(id)}
        />
      )}

      {screen === 'profile' && (
        <ProfileView
          user={user}
          subView={profileSubView}
          setSubView={setProfileSubView}
          reviews={reviews}
          vehicles={VEHICLES}
          favorites={favorites}
          notifications={notifications}
          settings={settings}
          viewsCount={viewsCount}
          onBackHome={() => navigate('home')}
          onUpdateProfile={handleUpdateProfile}
          onUpdateSettings={handleUpdateSettings}
          onResetAllData={handleResetAllData}
          onOpenAuth={() => navigate('auth')}
          onSignOut={handleSignOut}
          onReplayTour={() => navigate('splash')}
          onSelectVehicle={(id) => handleSelectVehicle(id)}
          onToggleFavorite={handleToggleFavorite}
          onEditReview={handleEditReview}
          onDeleteReview={handleDeleteReview}
          onMarkAllRead={handleMarkAllRead}
          onStartRate={() => handleStartRate()}
          onShowToast={showToast}
        />
      )}
    </AppShell>
  );
}
