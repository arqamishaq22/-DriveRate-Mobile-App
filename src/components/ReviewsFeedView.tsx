import { useMemo, useState } from 'react';
import { Pencil, Search, Star, ThumbsUp, Trash2 } from 'lucide-react';
import { formatRelativeDate } from '../data/vehicles';
import { getInitials } from '../utils/storage';
import type { Review, Vehicle } from '../types';
import { StarDisplay } from './StarRating';
import { VehicleVisual } from './VehicleVisual';

interface ReviewsFeedViewProps {
  reviews: Review[];
  vehicles: Vehicle[];
  currentUserId: string;
  onSelectVehicle: (vehicleId: string) => void;
  onToggleHelpful: (reviewId: string) => void;
  onEditReview: (review: Review) => void;
  onDeleteReview: (reviewId: string) => void;
  onStartRate: () => void;
}

export function ReviewsFeedView({
  reviews,
  vehicles,
  currentUserId,
  onSelectVehicle,
  onToggleHelpful,
  onEditReview,
  onDeleteReview,
  onStartRate,
}: ReviewsFeedViewProps) {
  const [query, setQuery] = useState('');
  const [starFilter, setStarFilter] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'recent' | 'helpful' | 'highest'>('recent');

  const vehicleMap = useMemo(
    () => new Map(vehicles.map((v) => [v.id, v])),
    [vehicles]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = reviews.filter((r) => {
      if (starFilter > 0 && r.rating !== starFilter) return false;
      if (!q) return true;
      const car = vehicleMap.get(r.vehicleId);
      return (
        r.comment.toLowerCase().includes(q) ||
        r.title.toLowerCase().includes(q) ||
        r.authorName.toLowerCase().includes(q) ||
        (car ? car.name.toLowerCase().includes(q) : false)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'helpful') {
        return (
          b.baseHelpfulCount + b.helpfulBy.length - (a.baseHelpfulCount + a.helpfulBy.length)
        );
      }
      if (sortBy === 'highest') {
        return b.rating - a.rating || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [reviews, query, starFilter, sortBy, vehicleMap]);

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 pt-4 lg:pt-8 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Community Reviews
          </h1>
          <p className="mt-1 text-sm text-slate-500 tabular-nums">
            {reviews.length} written driver {reviews.length === 1 ? 'review' : 'reviews'}
          </p>
        </div>
        <button
          type="button"
          onClick={onStartRate}
          className="min-h-[42px] px-5 rounded-full bg-[#0044E9] hover:bg-[#083BC0] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Write a review</span>
          <Star className="w-4 h-4 fill-white" />
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search reviews by car, keyword, or reviewer..."
            aria-label="Search reviews"
            className="w-full min-h-[44px] pl-10 pr-4 rounded-xl bg-white border border-slate-200 text-sm focus:border-[#0044E9] focus:outline-none"
          />
        </div>
        <select
          aria-label="Sort reviews"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'recent' | 'helpful' | 'highest')}
          className="min-h-[44px] px-3.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 focus:border-[#0044E9] focus:outline-none"
        >
          <option value="recent">Most recent</option>
          <option value="helpful">Most helpful</option>
          <option value="highest">Highest rated</option>
        </select>
      </div>

      {/* Star filter tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {[0, 5, 4, 3, 2, 1].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setStarFilter(s)}
            className={`min-h-[38px] px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              starFilter === s
                ? 'bg-[#0044E9] text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            {s === 0 ? 'All ratings' : `${s} stars`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200/80 px-6 py-14 text-center">
          <p className="text-base font-semibold text-slate-900">No reviews match your filter</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setStarFilter(0);
            }}
            className="mt-4 min-h-[40px] px-5 rounded-full bg-[#0044E9] text-white text-sm font-semibold hover:bg-[#083BC0] cursor-pointer"
          >
            Show all reviews
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((rev) => {
            const car = vehicleMap.get(rev.vehicleId);
            const isOwn = rev.isUserCreated && rev.authorId === currentUserId;
            const isHelpful = rev.helpfulBy.includes(currentUserId);
            const helpfulTotal = rev.baseHelpfulCount + rev.helpfulBy.length;

            return (
              <article
                key={rev.id}
                className="rounded-2xl bg-white border border-slate-200/80 p-5 space-y-3"
              >
                {car && (
                  <button
                    type="button"
                    onClick={() => onSelectVehicle(car.id)}
                    className="w-full flex items-center gap-3 pb-3 border-b border-slate-100 text-left group cursor-pointer"
                  >
                    <VehicleVisual
                      vehicle={car}
                      compact
                      className="w-16 h-12 rounded-lg shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-slate-900 group-hover:text-[#0044E9] transition-colors truncate">
                        {car.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {car.subtitle} <span aria-hidden="true">·</span>{' '}
                        <span className="tabular-nums">{car.year}</span>
                      </p>
                    </div>
                  </button>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#EEF4FF] text-[#0044E9] font-display font-bold text-xs flex items-center justify-center shrink-0">
                      {getInitials(rev.authorName)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {rev.authorName}
                        {isOwn && <span className="ml-1.5 text-xs text-[#0044E9]">· You</span>}
                      </p>
                      <p className="text-xs text-slate-500">{formatRelativeDate(rev.createdAt)}</p>
                    </div>
                  </div>
                  <StarDisplay rating={rev.rating} size="sm" />
                </div>

                {rev.title && (
                  <h2 className="text-base font-semibold text-slate-900">{rev.title}</h2>
                )}
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {rev.comment}
                </p>

                {rev.photoDataUrl && (
                  <img
                    src={rev.photoDataUrl}
                    alt={car ? `Driver photo of ${car.name}` : 'Review photo'}
                    className="w-40 h-28 rounded-xl object-cover border border-slate-200"
                  />
                )}

                <div className="pt-2 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onToggleHelpful(rev.id)}
                    aria-pressed={isHelpful}
                    className={`min-h-[36px] px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      isHelpful
                        ? 'bg-[#EEF4FF] text-[#0044E9]'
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
          })}
        </div>
      )}
    </div>
  );
}
