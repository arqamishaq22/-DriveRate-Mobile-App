import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Heart,
  LayoutGrid,
  Menu,
  Search,
  Star,
  X,
} from 'lucide-react';
import {
  CATEGORY_TILES,
  MEDIA_ASSETS,
  computeVehicleRating,
  formatCompactCount,
  formatPrice,
  matchesCategory,
} from '../data/vehicles';
import type {
  CategoryFilter,
  CurrencyCode,
  FuelType,
  Review,
  SortOption,
  UserProfile,
  Vehicle,
} from '../types';
import { VehicleVisual } from './VehicleVisual';

interface HomeViewProps {
  vehicles: Vehicle[];
  reviews: Review[];
  favorites: string[];
  currency: CurrencyCode;
  user: UserProfile;
  unreadCount: number;
  onOpenDrawer: () => void;
  onOpenNotifications: () => void;
  onSelectVehicle: (vehicleId: string) => void;
  onToggleFavorite: (vehicleId: string) => void;
  onOpenCategories: () => void;
  onOpenCategory: (filter: CategoryFilter | 'All', sort?: SortOption) => void;
  onOpenCompare: () => void;
}

export function HomeView({
  vehicles,
  reviews,
  favorites,
  currency,
  user,
  unreadCount,
  onOpenDrawer,
  onOpenNotifications,
  onSelectVehicle,
  onToggleFavorite,
  onOpenCategories,
  onOpenCategory,
  onOpenCompare,
}: HomeViewProps) {
  const [query, setQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter | 'All'>('All');
  const [selectedFuel, setSelectedFuel] = useState<FuelType | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('rating');

  const firstName = user.isGuest ? '' : user.name.trim().split(/\s+/)[0] || '';

  const hasActiveFilters =
    query.trim().length > 0 || selectedCategory !== 'All' || selectedFuel !== 'All';

  const ratedVehicles = useMemo(
    () =>
      vehicles.map((v) => ({
        vehicle: v,
        rating: computeVehicleRating(v, reviews),
      })),
    [vehicles, reviews]
  );

  const displayedVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = ratedVehicles.filter(({ vehicle }) => {
      if (!matchesCategory(vehicle, selectedCategory)) return false;
      if (selectedFuel !== 'All' && vehicle.specs.fuelType !== selectedFuel) return false;
      if (!q) return true;
      return (
        vehicle.name.toLowerCase().includes(q) ||
        vehicle.brand.toLowerCase().includes(q) ||
        vehicle.category.toLowerCase().includes(q) ||
        vehicle.subtitle.toLowerCase().includes(q)
      );
    });

    if (!hasActiveFilters) {
      // Preserve curated Figma order: Toyota Fortuner, BMW X5, BMW M4, BMW 330i, Hyundai Ioniq 5, Honda Civic RS
      return ratedVehicles.slice(0, 6);
    }

    return [...filtered].sort((a, b) => {
      if (sortBy === 'rating') return b.rating.average - a.rating.average || b.rating.count - a.rating.count;
      if (sortBy === 'reviews') return b.rating.count - a.rating.count;
      if (sortBy === 'price-asc') return a.vehicle.priceUsd - b.vehicle.priceUsd;
      return b.vehicle.priceUsd - a.vehicle.priceUsd;
    });
  }, [ratedVehicles, query, selectedCategory, selectedFuel, sortBy, hasActiveFilters]);

  const clearFilters = () => {
    setQuery('');
    setSelectedCategory('All');
    setSelectedFuel('All');
    setSortBy('rating');
  };

  return (
    <div className="w-full bg-white">
      {/* Top royal-blue header + promo banner area */}
      <div className="lg:max-w-7xl lg:mx-auto lg:px-8 lg:pt-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-6 lg:items-stretch">
          {/* Signature Royal-Blue Rounded Greeting & Search Block (visible on BOTH mobile & desktop!) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0044E9] via-[#0A57FF] to-[#0031B2] text-white px-5 sm:px-6 pt-5 pb-20 lg:pb-7 lg:p-8 rounded-b-[32px] lg:rounded-[28px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={onOpenDrawer}
                  aria-label="Open navigation menu"
                  className="lg:hidden min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <Menu className="w-6 h-6" />
                </button>
                <span className="hidden lg:inline text-xs font-medium text-blue-100/90">
                  Rate · Review · Choose
                </span>
                <button
                  type="button"
                  onClick={onOpenNotifications}
                  aria-label={
                    unreadCount > 0
                      ? `Open notifications, ${unreadCount} unread`
                      : 'Open notifications'
                  }
                  className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <Bell className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-2 lg:mt-4">
                <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight">
                  {firstName ? `Hello, ${firstName}` : 'Hello'}
                </h1>
                <p className="text-sm lg:text-base text-blue-100 mt-1">
                  Find your perfect ride!
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2.5">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Cars..."
                  aria-label="Search vehicles"
                  className="w-full min-h-[46px] pl-10 pr-4 rounded-full bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60 shadow-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => setFiltersOpen((v) => !v)}
                aria-expanded={filtersOpen}
                aria-label="Toggle vehicle filters"
                className={`min-h-[46px] min-w-[46px] rounded-2xl flex items-center justify-center transition-colors shadow-sm cursor-pointer ${
                  filtersOpen || hasActiveFilters
                    ? 'bg-slate-950 text-white'
                    : 'bg-white text-[#0044E9] hover:bg-blue-50'
                }`}
              >
                <LayoutGrid className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Promo Banner: "Drive Smarter with Drive Rate" + Red BMW (overlaps blue header on mobile like Screen 4!) */}
          <div className="lg:col-span-7 px-5 sm:px-6 lg:px-0 -mt-14 lg:mt-0">
            <section
              aria-label="Drive Smarter highlight"
              className="relative h-full min-h-[178px] sm:min-h-[215px] lg:min-h-[260px] rounded-[24px] lg:rounded-[28px] overflow-hidden bg-[#031036] text-white flex items-center shadow-xl shadow-[#0044E9]/20"
            >
              <img
                src={MEDIA_ASSETS.bannerRedSports}
                alt="Glossy red BMW sports coupe on a deep navy blue backdrop"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-[76%_58%] sm:object-[72%_56%]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#020B26]/95 via-[#051B5C]/78 to-transparent" />
              <div className="relative z-10 p-5 sm:p-8 lg:p-10 max-w-[260px] sm:max-w-sm lg:max-w-md">
                <h2 className="font-display text-xl sm:text-3xl lg:text-4xl font-bold leading-[1.12] tracking-tight">
                  Drive <span className="text-[#93C5FD]">Smarter</span>
                  <br />
                  with <span className="text-[#388BFF]">Drive Rate</span>
                </h2>
                <p className="mt-2 text-[11px] sm:text-sm text-blue-100/90">
                  Compare <span aria-hidden="true" className="mx-1 text-blue-400">·</span> Rate{' '}
                  <span aria-hidden="true" className="mx-1 text-blue-400">·</span> Decide
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenCategories}
                    className="min-h-[40px] px-4 sm:px-5 py-2 rounded-full bg-[#0044E9] hover:bg-[#1362FF] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <span>Explore Now</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCompare}
                    className="hidden sm:inline-flex min-h-[40px] px-4 py-2 rounded-full border border-white/25 bg-white/8 hover:bg-white/15 text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    Compare
                  </button>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Main white body */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-6 lg:pt-8 space-y-6">
        {/* Expandable filter drawer */}
        {filtersOpen && (
          <div className="rounded-2xl bg-[#F4F7FE] border border-[#DCE7FF] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">Filter vehicles</h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-semibold text-[#0044E9] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Reset all</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div>
                <label htmlFor="filter-cat" className="block text-xs font-medium text-slate-600 mb-1">
                  Category or brand
                </label>
                <select
                  id="filter-cat"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as CategoryFilter | 'All')}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-[#0044E9] focus:outline-none"
                >
                  <option value="All">All categories</option>
                  {CATEGORY_TILES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="filter-fuel" className="block text-xs font-medium text-slate-600 mb-1">
                  Fuel type
                </label>
                <select
                  id="filter-fuel"
                  value={selectedFuel}
                  onChange={(e) => setSelectedFuel(e.target.value as FuelType | 'All')}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-[#0044E9] focus:outline-none"
                >
                  <option value="All">All fuel types</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Electric">Electric</option>
                </select>
              </div>

              <div>
                <label htmlFor="filter-sort" className="block text-xs font-medium text-slate-600 mb-1">
                  Sort by
                </label>
                <select
                  id="filter-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-[#0044E9] focus:outline-none"
                >
                  <option value="rating">Highest rated</option>
                  <option value="reviews">Most reviewed</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Quick category pills */}
        {!hasActiveFilters && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
            <button
              type="button"
              onClick={() => onOpenCategory('All')}
              className="min-h-[38px] px-4 rounded-full bg-[#0044E9] text-white text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              All ({vehicles.length})
            </button>
            {CATEGORY_TILES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onOpenCategory(cat.id)}
                className="min-h-[38px] px-4 rounded-full bg-[#F1F5FF] text-slate-800 hover:bg-[#DCE8FF] hover:text-[#0044E9] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Popular Vehicles (exact Figma soft-blue horizontal card style!) */}
        <section aria-label={hasActiveFilters ? 'Search results' : 'Popular Vehicles'}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl lg:text-2xl font-bold text-slate-950 tracking-tight">
              {hasActiveFilters
                ? `Matching Vehicles (${displayedVehicles.length})`
                : 'Popular Vehicles'}
            </h2>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-[#0044E9] hover:underline py-2 cursor-pointer"
              >
                Clear search
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenCategories}
                className="min-h-[32px] px-4 py-1 rounded-full bg-[#0044E9] hover:bg-[#0035BD] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                See All
              </button>
            )}
          </div>

          {displayedVehicles.length === 0 ? (
            <div className="rounded-2xl bg-[#F4F7FE] border border-[#DCE7FF] px-6 py-12 text-center">
              <p className="text-base font-semibold text-slate-900">No matching vehicles found</p>
              <p className="mt-1 text-sm text-slate-500">
                Try another model name or reset your filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 min-h-[42px] px-5 rounded-full bg-[#0044E9] text-white text-sm font-semibold hover:bg-[#0035BD] cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 lg:gap-4">
              {displayedVehicles.map(({ vehicle, rating }, index) => {
                const isFav = favorites.includes(vehicle.id);
                const needsWhitePlate = !vehicle.blendOnLight && vehicle.studioBg === 'bg-white';

                return (
                  <article
                    key={vehicle.id}
                    className="group rounded-2xl bg-gradient-to-r from-[#D5E4FF] via-[#E8F0FF] to-[#F3F7FF] border border-[#C2D8FF]/75 hover:border-[#0044E9]/45 px-3 py-2.5 sm:px-4 sm:py-3 flex items-center gap-3.5 sm:gap-4 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle.id)}
                      className="flex-1 flex items-center gap-3.5 sm:gap-5 text-left min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0044E9] rounded-xl"
                    >
                      <VehicleVisual
                        vehicle={vehicle}
                        priority={index < 4}
                        transparentBg={!needsWhitePlate}
                        className={`w-32 h-20 sm:w-40 sm:h-24 rounded-xl shrink-0 ${
                          needsWhitePlate ? 'bg-white shadow-xs' : ''
                        }`}
                      />
                      <div className="min-w-0 flex-1 py-1">
                        <h3 className="font-display text-base sm:text-lg font-bold text-slate-950 truncate group-hover:text-[#0044E9] transition-colors">
                          {vehicle.name}
                        </h3>
                        <p className="text-xs text-slate-600 truncate mt-0.5">
                          {vehicle.subtitle} <span aria-hidden="true">·</span>{' '}
                          <span className="tabular-nums">{vehicle.year}</span>
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-0.5">
                          <div className="inline-flex items-center gap-1 text-xs sm:text-sm">
                            <Star className="w-4 h-4 fill-[#FFC107] text-[#FFC107] shrink-0" />
                            <span className="font-bold text-slate-950 tabular-nums">
                              {rating.average.toFixed(1)}
                            </span>
                            <span className="text-slate-600 text-xs tabular-nums">
                              ({formatCompactCount(rating.count)} reviews)
                            </span>
                          </div>
                        </div>
                        <p className="mt-1 text-xs font-semibold text-[#0044E9] tabular-nums">
                          {formatPrice(vehicle, currency)}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(vehicle.id)}
                      aria-label={
                        isFav
                          ? `Remove ${vehicle.name} from favorites`
                          : `Save ${vehicle.name} to favorites`
                      }
                      aria-pressed={isFav}
                      className="min-h-[44px] min-w-[44px] self-start flex items-center justify-center rounded-full hover:bg-white/60 transition-colors shrink-0 cursor-pointer"
                    >
                      <Heart
                        className={`w-5 h-5 transition-colors ${
                          isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-700'
                        }`}
                      />
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
