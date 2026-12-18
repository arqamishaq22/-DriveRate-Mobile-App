import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Cog,
  Fuel,
  Gauge,
  Heart,
  Pencil,
  Scale,
  Share2,
  Star,
  ThumbsUp,
  Trash2,
  X,
} from 'lucide-react';
import {
  computeVehicleRating,
  formatPrice,
  formatRelativeDate,
} from '../data/vehicles';
import { getInitials } from '../utils/storage';
import type { CurrencyCode, Review, Vehicle } from '../types';
import { StarDisplay } from './StarRating';
import { VehicleVisual } from './VehicleVisual';

interface VehicleDetailViewProps {
  vehicle: Vehicle;
  allReviews: Review[];
  isFavorite: boolean;
  currency: CurrencyCode;
  currentUserId: string;
  initialTab?: 'overview' | 'specification' | 'reviews';
  onBack: () => void;
  onToggleFavorite: (vehicleId: string) => void;
  onShare: (vehicle: Vehicle) => void;
  onRateVehicle: (vehicleId: string) => void;
  onCompareVehicle: (vehicleId: string) => void;
  onToggleHelpful: (reviewId: string) => void;
  onEditReview: (review: Review) => void;
  onDeleteReview: (reviewId: string) => void;
}

export function VehicleDetailView({
  vehicle,
  allReviews,
  isFavorite,
  currency,
  currentUserId,
  initialTab = 'overview',
  onBack,
  onToggleFavorite,
  onShare,
  onRateVehicle,
  onCompareVehicle,
  onToggleHelpful,
  onEditReview,
  onDeleteReview,
}: VehicleDetailViewProps) {
  const [tab, setTab] = useState<'overview' | 'specification' | 'reviews'>(initialTab);
  const [variantIdx, setVariantIdx] = useState(0);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const activeVariant = vehicle.variants?.[variantIdx];

  const rating = useMemo(
    () => computeVehicleRating(vehicle, allReviews),
    [vehicle, allReviews]
  );

  const vehicleReviews = useMemo(
    () =>
      allReviews
        .filter((r) => r.vehicleId === vehicle.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [allReviews, vehicle.id]
  );

  const specRows = [
    { label: 'Engine / Battery', value: vehicle.specs.engine },
    { label: 'Maximum Power', value: vehicle.specs.power },
    { label: 'Peak Torque', value: vehicle.specs.torque },
    { label: 'Transmission', value: vehicle.specs.transmission },
    { label: 'Fuel Type', value: vehicle.specs.fuelType },
    { label: 'Efficiency / Range', value: vehicle.specs.mileage },
    { label: 'Drivetrain', value: vehicle.specs.drivetrain },
    { label: 'Seating Capacity', value: vehicle.specs.seating },
    { label: 'Ground Clearance', value: vehicle.specs.groundClearance },
    { label: 'Boot Space', value: vehicle.specs.bootSpace },
    { label: 'Safety Rating', value: vehicle.specs.safetyRating },
    { label: 'Standard Warranty', value: vehicle.specs.warranty },
  ];

  const isLightStage = !vehicle.studioBg.includes('#03') && !vehicle.studioBg.includes('#07') && !vehicle.studioBg.includes('#08');

  return (
    <div className="w-full bg-white pb-28 lg:pb-14">
      <div className="max-w-7xl mx-auto lg:px-8 lg:pt-8">
        {/* Desktop top action bar */}
        <div className="hidden lg:flex items-center justify-between mb-5">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] px-2 -ml-2 inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onCompareVehicle(vehicle.id)}
              className="min-h-[40px] px-4 rounded-full bg-[#F1F5FF] text-xs font-semibold text-slate-800 hover:bg-[#DCE8FF] hover:text-[#0044E9] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Scale className="w-4 h-4" />
              <span>Compare</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(vehicle.id)}
              aria-pressed={isFavorite}
              className="min-h-[40px] px-4 rounded-full border border-slate-200 bg-white text-xs font-semibold text-slate-800 hover:border-slate-300 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}`}
              />
              <span>{isFavorite ? 'Saved' : 'Save'}</span>
            </button>
            <button
              type="button"
              onClick={() => onShare(vehicle)}
              aria-label="Share vehicle"
              className="min-h-[40px] min-w-[40px] rounded-full border border-slate-200 bg-white text-slate-700 hover:border-slate-300 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2-column responsive hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-10 lg:items-start">
          {/* Left hero car stage matching Screen 6 sky-blue-to-white backdrop */}
          <div className="lg:col-span-7">
            <div
              className={`relative bg-gradient-to-b ${vehicle.studioAccent} lg:rounded-[28px] overflow-hidden`}
            >
              {/* Mobile overlay controls */}
              <div className="lg:hidden absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="Go back"
                  className="min-h-[42px] min-w-[42px] rounded-full bg-white/85 backdrop-blur-sm text-slate-900 flex items-center justify-center shadow-sm cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(vehicle.id)}
                    aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
                    aria-pressed={isFavorite}
                    className="min-h-[42px] min-w-[42px] rounded-full bg-white/85 backdrop-blur-sm text-slate-900 flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-800'
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onShare(vehicle)}
                    aria-label="Share vehicle"
                    className="min-h-[42px] min-w-[42px] rounded-full bg-white/85 backdrop-blur-sm text-slate-900 flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <VehicleVisual
                vehicle={vehicle}
                mode="detail"
                overrideImage={activeVariant?.image}
                overrideClassName={activeVariant?.className}
                overrideBlendOnLight={activeVariant?.blendOnLight}
                transparentBg={Boolean(
                  activeVariant?.blendOnLight ?? vehicle.detailBlendOnLight
                )}
                priority
                className="w-full aspect-[4/3] sm:aspect-[16/10]"
              />

              {/* Subtle bottom white fade so photo merges into white content on mobile */}
              {isLightStage && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent lg:hidden"
                />
              )}

              {/* Optional interactive color finish selector (e.g. Attitude Black / Pearl White for Toyota Fortuner) */}
              {vehicle.variants && vehicle.variants.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-slate-200/80 shadow-sm">
                  {vehicle.variants.map((variant, idx) => (
                    <button
                      key={variant.label}
                      type="button"
                      onClick={() => setVariantIdx(idx)}
                      aria-label={`View in ${variant.label}`}
                      aria-pressed={idx === variantIdx}
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        idx === variantIdx
                          ? 'bg-[#EEF4FF] text-[#0044E9]'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full ${variant.swatchClass} ${
                          idx === variantIdx ? 'ring-2 ring-offset-1 ring-[#0044E9]' : ''
                        }`}
                      />
                      <span className="hidden sm:inline">{variant.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right contiguous info + 3 stat tiles + CTA */}
          <div className="lg:col-span-5 px-5 sm:px-6 lg:px-0 pt-3 lg:pt-0">
            <div className="lg:rounded-[28px] lg:bg-[#F7FAFF] lg:border lg:border-[#DCE7FF] lg:p-7">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                {vehicle.name}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                {vehicle.subtitle} <span aria-hidden="true">·</span>{' '}
                <span className="tabular-nums">{vehicle.year}</span>
              </p>

              <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-slate-200/80">
                <div className="inline-flex items-center gap-1.5 text-sm">
                  <Star className="w-5 h-5 fill-[#FFC107] text-[#FFC107]" />
                  <span className="font-bold text-slate-950 tabular-nums">
                    {rating.average.toFixed(1)}
                  </span>
                  <span className="text-slate-600 text-xs sm:text-sm tabular-nums">
                    ({rating.count.toLocaleString('en-US')} Reviews)
                  </span>
                </div>
                <p className="font-display text-xl sm:text-2xl font-bold text-slate-950 tabular-nums">
                  {formatPrice(vehicle, currency)}
                </p>
              </div>

              {/* 3 key stat cards matching Screen 6 */}
              <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                {[
                  {
                    icon: Gauge,
                    label: vehicle.specs.fuelType === 'Electric' ? 'Battery' : 'Engine',
                    value: vehicle.specs.engineShort,
                  },
                  {
                    icon: Fuel,
                    label: vehicle.specs.fuelType === 'Electric' ? 'Range' : 'Mileage',
                    value: vehicle.specs.mileageShort,
                  },
                  {
                    icon: Cog,
                    label: 'Transmission',
                    value: vehicle.specs.transmissionShort,
                  },
                ].map((tile) => {
                  const Icon = tile.icon;
                  return (
                    <div
                      key={tile.label}
                      className="rounded-2xl bg-white border border-slate-200/90 px-2.5 py-3.5 text-center shadow-xs"
                    >
                      <Icon className="w-5 h-5 text-slate-700 mx-auto" />
                      <p className="mt-1.5 text-[11px] text-slate-500 truncate">{tile.label}</p>
                      <p className="mt-0.5 text-xs sm:text-sm font-bold text-slate-950 tabular-nums truncate">
                        {tile.value}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Desktop primary CTA */}
              <div className="hidden lg:block mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onRateVehicle(vehicle.id)}
                  className="w-full min-h-[52px] rounded-full bg-[#0044E9] hover:bg-[#0035BD] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#0044E9]/25 cursor-pointer"
                >
                  <span>Rate This Car</span>
                  <Star className="w-4 h-4 fill-white" />
                </button>
                <p className="text-center text-xs text-slate-500">
                  {vehicle.specs.safetyRating} <span aria-hidden="true">·</span> {vehicle.specs.seating}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Underline Tabs: Overview | Specification | Reviews */}
        <div className="mt-6 lg:mt-10 px-5 sm:px-6 lg:px-0">
          <div
            className="flex items-center justify-between sm:justify-start sm:gap-10 border-b border-slate-200"
            role="tablist"
            aria-label="Vehicle information tabs"
          >
            {(
              [
                { id: 'overview', label: 'Overview' },
                { id: 'specification', label: 'Specification' },
                { id: 'reviews', label: `Reviews` },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`relative pb-3 text-sm sm:text-base font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-[#0044E9]' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#0044E9] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-5">
            {tab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 space-y-3.5">
                  <h2 className="inline-block rounded-md bg-[#DCE8FF] px-3 py-1 font-display text-sm sm:text-base font-bold text-[#0044E9]">
                    About the car
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-prose">
                    {vehicle.about}
                  </p>
                  <div className="pt-2 lg:hidden">
                    <button
                      type="button"
                      onClick={() => onCompareVehicle(vehicle.id)}
                      className="min-h-[42px] px-4 rounded-full bg-[#EEF4FF] text-xs font-semibold text-[#0044E9] hover:bg-[#DCE8FF] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Scale className="w-4 h-4" />
                      <span>Compare with another car</span>
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <h2 className="font-display text-base sm:text-lg font-bold text-slate-950">
                    Key highlights
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    {vehicle.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0044E9] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {tab === 'specification' && (
              <div className="rounded-2xl bg-[#F7FAFF] border border-[#DCE7FF] overflow-hidden">
                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="px-5 py-4 border-b border-[#DCE7FF]/70 sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0"
                    >
                      <dt className="text-xs font-medium text-slate-500">{row.label}</dt>
                      <dd className="mt-1 text-sm font-bold text-slate-950 tabular-nums">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {tab === 'reviews' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4 rounded-2xl bg-[#F7FAFF] border border-[#DCE7FF] p-6 h-fit">
                  <div className="flex items-center gap-4">
                    <span className="font-display text-4xl font-bold text-slate-950 tabular-nums">
                      {rating.average.toFixed(1)}
                    </span>
                    <div>
                      <StarDisplay rating={rating.average} size="md" />
                      <p className="mt-1 text-xs text-slate-500 tabular-nums">
                        {rating.count.toLocaleString('en-US')} total ratings
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {([5, 4, 3, 2, 1] as const).map((star) => {
                      const count = rating.distribution[star];
                      const pct = rating.count > 0 ? Math.round((count / rating.count) * 100) : 0;
                      return (
                        <div key={star} className="flex items-center gap-3 text-xs">
                          <span className="w-7 font-semibold text-slate-700 tabular-nums shrink-0">
                            {star} ★
                          </span>
                          <svg
                            viewBox="0 0 100 8"
                            preserveAspectRatio="none"
                            className="flex-1 h-2 rounded-full overflow-hidden"
                            aria-hidden="true"
                          >
                            <rect x="0" y="0" width="100" height="8" rx="4" fill="#DCE7FF" />
                            <rect x="0" y="0" width={pct} height="8" rx="4" fill="#0044E9" />
                          </svg>
                          <span className="w-9 text-right text-slate-500 tabular-nums shrink-0">
                            {pct}%
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => onRateVehicle(vehicle.id)}
                    className="mt-6 w-full min-h-[44px] rounded-full bg-[#0044E9] hover:bg-[#0035BD] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Write a review
                  </button>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  {vehicleReviews.length === 0 ? (
                    <div className="rounded-2xl bg-[#F7FAFF] border border-[#DCE7FF] px-6 py-12 text-center">
                      <p className="text-base font-semibold text-slate-900">No written reviews yet</p>
                      <p className="mt-1 text-sm text-slate-500">
                        Be the first driver to share your thoughts on the {vehicle.name}.
                      </p>
                    </div>
                  ) : (
                    vehicleReviews.map((rev) => {
                      const isOwn = rev.isUserCreated && rev.authorId === currentUserId;
                      const isHelpful = rev.helpfulBy.includes(currentUserId);
                      const helpfulTotal = rev.baseHelpfulCount + rev.helpfulBy.length;
                      return (
                        <article
                          key={rev.id}
                          className="rounded-2xl bg-white border border-slate-200/90 p-5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="w-10 h-10 rounded-full bg-[#DCE8FF] text-[#0044E9] font-display font-bold text-sm flex items-center justify-center shrink-0">
                                {getInitials(rev.authorName)}
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-slate-950 truncate">
                                  {rev.authorName}
                                  {isOwn && (
                                    <span className="ml-1.5 text-xs font-medium text-[#0044E9]">
                                      · You
                                    </span>
                                  )}
                                </p>
                                <p className="text-xs text-slate-500">
                                  {formatRelativeDate(rev.createdAt)}
                                </p>
                              </div>
                            </div>
                            <StarDisplay rating={rev.rating} size="sm" />
                          </div>

                          {rev.title && (
                            <h3 className="mt-3 text-sm sm:text-base font-bold text-slate-950">
                              {rev.title}
                            </h3>
                          )}
                          <p className="mt-1.5 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                            {rev.comment}
                          </p>

                          {rev.photoDataUrl && (
                            <button
                              type="button"
                              onClick={() => setLightboxSrc(rev.photoDataUrl ?? null)}
                              className="mt-3 block rounded-xl overflow-hidden border border-slate-200 w-36 h-24 cursor-pointer"
                              aria-label="Enlarge review photo"
                            >
                              <img
                                src={rev.photoDataUrl}
                                alt={`Driver photo of ${vehicle.name}`}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          )}

                          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => onToggleHelpful(rev.id)}
                              aria-pressed={isHelpful}
                              className={`min-h-[36px] px-3 rounded-full inline-flex items-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                isHelpful
                                  ? 'bg-[#DCE8FF] text-[#0044E9]'
                                  : 'text-slate-600 hover:bg-slate-100'
                              }`}
                            >
                              <ThumbsUp className="w-3.5 h-3.5" />
                              <span className="tabular-nums">Helpful ({helpfulTotal})</span>
                            </button>

                            {isOwn && (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => onEditReview(rev)}
                                  className="min-h-[36px] px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                  <span>Edit</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteReview(rev.id)}
                                  className="min-h-[36px] px-2.5 rounded-lg inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:bg-red-50 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>Delete</span>
                                </button>
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile sticky bottom CTA matching Screen 6 */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 px-5 pt-3 pb-4 pb-safe bg-white/95 backdrop-blur-md border-t border-slate-100">
        <button
          type="button"
          onClick={() => onRateVehicle(vehicle.id)}
          className="w-full min-h-[52px] rounded-full bg-[#0044E9] hover:bg-[#0035BD] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2 shadow-lg shadow-[#0044E9]/30 cursor-pointer"
        >
          <span>Rate This Car</span>
          <Star className="w-4 h-4 fill-white" />
        </button>
      </div>

      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Review photo"
        >
          <button
            type="button"
            onClick={() => setLightboxSrc(null)}
            aria-label="Close photo"
            className="absolute top-4 right-4 min-h-[44px] min-w-[44px] rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxSrc}
            alt="Full-size review photo"
            className="max-w-full max-h-[85vh] rounded-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
