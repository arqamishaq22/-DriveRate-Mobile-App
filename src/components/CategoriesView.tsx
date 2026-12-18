import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Heart, Search, Star, Trophy, X } from 'lucide-react';
import {
  CATEGORY_TILES,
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
  Vehicle,
} from '../types';
import { VehicleVisual } from './VehicleVisual';

interface CategoriesViewProps {
  mode: 'categories' | 'catalog';
  vehicles: Vehicle[];
  reviews: Review[];
  favorites: string[];
  currency: CurrencyCode;
  activeFilter: CategoryFilter | 'All';
  activeSort: SortOption;
  topRatedOnly: boolean;
  onBack: () => void;
  onSelectCategory: (filter: CategoryFilter | 'All', sort?: SortOption, topRated?: boolean) => void;
  onSelectVehicle: (vehicleId: string) => void;
  onToggleFavorite: (vehicleId: string) => void;
}

export function CategoriesView({
  mode,
  vehicles,
  reviews,
  favorites,
  currency,
  activeFilter,
  activeSort,
  topRatedOnly,
  onBack,
  onSelectCategory,
  onSelectVehicle,
  onToggleFavorite,
}: CategoriesViewProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [fuel, setFuel] = useState<FuelType | 'All'>('All');

  const catalogVehicles = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = vehicles
      .filter((v) => matchesCategory(v, activeFilter))
      .filter((v) => (fuel === 'All' ? true : v.specs.fuelType === fuel))
      .filter((v) => {
        if (!q) return true;
        return (
          v.name.toLowerCase().includes(q) ||
          v.brand.toLowerCase().includes(q) ||
          v.category.toLowerCase().includes(q)
        );
      })
      .map((v) => ({ vehicle: v, rating: computeVehicleRating(v, reviews) }));

    list.sort((a, b) => {
      if (activeSort === 'rating') return b.rating.average - a.rating.average || b.rating.count - a.rating.count;
      if (activeSort === 'reviews') return b.rating.count - a.rating.count;
      if (activeSort === 'price-asc') return a.vehicle.priceUsd - b.vehicle.priceUsd;
      return b.vehicle.priceUsd - a.vehicle.priceUsd;
    });

    return topRatedOnly ? list.slice(0, 6) : list;
  }, [vehicles, reviews, activeFilter, fuel, query, activeSort, topRatedOnly]);

  if (mode === 'categories') {
    const visibleTiles = CATEGORY_TILES.filter((t) =>
      query.trim() ? t.label.toLowerCase().includes(query.trim().toLowerCase()) : true
    );

    return (
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 pt-4 lg:pt-8 space-y-6 bg-white">
        {/* Centered header matching Screen 5 */}
        <div className="grid grid-cols-[44px_1fr_44px] items-center">
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-center font-display text-xl sm:text-2xl lg:text-3xl font-bold text-slate-950 tracking-tight">
            Categories
          </h1>
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v);
              setQuery('');
            }}
            aria-label={searchOpen ? 'Close search' : 'Search categories'}
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-full text-slate-900 hover:bg-slate-100 cursor-pointer justify-self-end"
          >
            {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
          </button>
        </div>

        {searchOpen && (
          <div className="relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search category or brand..."
              className="w-full min-h-[46px] pl-10 pr-4 rounded-full bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:bg-white focus:border-[#0044E9] focus:outline-none"
            />
          </div>
        )}

        {/* Exact alternating cobalt-blue & white 2x4 checkerboard matching Screen 5 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {visibleTiles.map((tile) => {
            const count = vehicles.filter((v) => matchesCategory(v, tile.id)).length;
            const isMobileBlue = tile.variant === 'blue';
            const isDesktopBlue = tile.desktopBlue;

            const cardBg = `${
              isMobileBlue
                ? 'bg-gradient-to-b from-[#0052FF] via-[#4C8DFF] to-[#BFD7FF] border-[#2563EB]/30'
                : 'bg-white border-slate-300'
            } ${
              isDesktopBlue
                ? 'lg:bg-gradient-to-b lg:from-[#0052FF] lg:via-[#4C8DFF] lg:to-[#BFD7FF] lg:border-[#2563EB]/30'
                : 'lg:bg-none lg:bg-white lg:border-slate-300'
            }`;

            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => onSelectCategory(tile.id, 'rating', false)}
                className={`group rounded-2xl border p-3.5 sm:p-4 flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-xs cursor-pointer ${cardBg}`}
              >
                <div className="w-full aspect-[16/10] rounded-xl overflow-hidden flex items-center justify-center">
                  <img
                    src={tile.previewImage}
                    alt={`${tile.label} category`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full rounded-xl ${tile.previewClassName} ${
                      tile.blendOnWhite && !isMobileBlue && !isDesktopBlue
                        ? 'mix-blend-multiply'
                        : ''
                    }`}
                  />
                </div>
                <span className="mt-2.5 font-display text-base sm:text-lg font-bold text-slate-950 tracking-tight">
                  {tile.label}
                </span>
                <span className="text-xs font-medium text-slate-900/75 tabular-nums">
                  ({count} {count === 1 ? 'model' : 'models'})
                </span>
              </button>
            );
          })}
        </div>

        {/* Bottom Top Rated Cars banner matching Screen 5 */}
        <button
          type="button"
          onClick={() => onSelectCategory('All', 'rating', true)}
          className="w-full rounded-2xl bg-gradient-to-r from-[#0044E9] via-[#0A57FF] to-[#0034B8] hover:brightness-105 active:scale-[0.99] text-white px-5 sm:px-7 py-4 sm:py-5 flex items-center justify-between gap-4 text-left transition-all shadow-lg shadow-[#0044E9]/25 cursor-pointer"
        >
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <Trophy className="w-7 h-7 text-[#FFC107]" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-lg sm:text-xl font-bold truncate">Top Rated Cars</h2>
              <p className="text-xs sm:text-sm text-blue-100 truncate">
                Explore the highest rated vehicles by our community
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </button>

        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => onSelectCategory('All', 'reviews', false)}
            className="min-h-[44px] px-5 text-sm font-semibold text-[#0044E9] hover:underline cursor-pointer"
          >
            View all {vehicles.length} vehicles
          </button>
        </div>
      </div>
    );
  }

  const heading = topRatedOnly
    ? 'Top Rated Cars'
    : activeFilter === 'All'
    ? 'All Vehicles'
    : activeFilter;

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-4 lg:pt-8 space-y-6 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to categories"
            className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full text-slate-800 hover:bg-slate-100 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-slate-950 tracking-tight">
              {heading}
            </h1>
            <p className="text-xs text-slate-500 tabular-nums">
              {catalogVehicles.length} {catalogVehicles.length === 1 ? 'vehicle' : 'vehicles'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter list..."
              aria-label="Filter vehicle list"
              className="w-full min-h-[42px] pl-10 pr-3 rounded-full bg-slate-50 border border-slate-200 text-sm focus:bg-white focus:border-[#0044E9] focus:outline-none"
            />
          </div>

          <select
            aria-label="Sort vehicles"
            value={activeSort}
            onChange={(e) => onSelectCategory(activeFilter, e.target.value as SortOption, topRatedOnly)}
            className="min-h-[42px] px-3.5 rounded-full bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 focus:bg-white focus:border-[#0044E9] focus:outline-none"
          >
            <option value="rating">Highest rated</option>
            <option value="reviews">Most reviewed</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>

      {/* Fuel filter */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {(['All', 'Petrol', 'Diesel', 'Hybrid', 'Electric'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFuel(f)}
            className={`min-h-[38px] px-4 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              fuel === f
                ? 'bg-[#0044E9] text-white'
                : 'bg-[#F1F5FF] text-slate-700 hover:bg-[#DCE8FF]'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {catalogVehicles.length === 0 ? (
        <div className="rounded-2xl bg-[#F4F7FE] border border-[#DCE7FF] px-6 py-14 text-center">
          <p className="text-base font-semibold text-slate-900">No vehicles match these filters</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setFuel('All');
              onSelectCategory('All', 'rating', false);
            }}
            className="mt-4 min-h-[42px] px-5 rounded-full bg-[#0044E9] text-white text-sm font-semibold hover:bg-[#0035BD] cursor-pointer"
          >
            Show all vehicles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {catalogVehicles.map(({ vehicle, rating }) => {
            const isFav = favorites.includes(vehicle.id);
            return (
              <article
                key={vehicle.id}
                className="group rounded-2xl bg-[#F4F7FE] border border-[#DCE7FF] overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectVehicle(vehicle.id)}
                  className="text-left flex-1 flex flex-col cursor-pointer"
                >
                  <VehicleVisual vehicle={vehicle} className="w-full aspect-[4/3]" />
                  <div className="p-4 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <p className="text-xs text-slate-500">
                        {vehicle.subtitle} <span aria-hidden="true">·</span>{' '}
                        <span className="tabular-nums">{vehicle.year}</span>
                      </p>
                      <h2 className="mt-0.5 font-display text-lg font-bold text-slate-950 group-hover:text-[#0044E9] transition-colors">
                        {vehicle.name}
                      </h2>
                      <p className="mt-1.5 text-xs text-slate-600 tabular-nums">
                        {vehicle.specs.engineShort} <span aria-hidden="true">·</span>{' '}
                        {vehicle.specs.mileageShort} <span aria-hidden="true">·</span>{' '}
                        {vehicle.specs.transmissionShort}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1 text-xs">
                        <Star className="w-4 h-4 fill-[#FFC107] text-[#FFC107]" />
                        <span className="font-bold text-slate-950 tabular-nums">
                          {rating.average.toFixed(1)}
                        </span>
                        <span className="text-slate-500 tabular-nums">
                          ({formatCompactCount(rating.count)} reviews)
                        </span>
                      </div>
                      <span className="text-sm font-bold text-[#0044E9] tabular-nums">
                        {formatPrice(vehicle, currency)}
                      </span>
                    </div>
                  </div>
                </button>
                <div className="px-4 py-2.5 bg-white border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">{vehicle.specs.fuelType}</span>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(vehicle.id)}
                    aria-label={isFav ? `Remove ${vehicle.name} from favorites` : `Save ${vehicle.name}`}
                    className="min-h-[36px] px-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0044E9] cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`}
                    />
                    <span>{isFav ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
