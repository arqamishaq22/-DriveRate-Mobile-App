import { useMemo, useState } from 'react';
import { ChevronRight, Star } from 'lucide-react';
import {
  computeVehicleRating,
  formatCompactCount,
  formatPrice,
} from '../data/vehicles';
import type { BodyCategory, CurrencyCode, Review, Vehicle } from '../types';
import { VehicleVisual } from './VehicleVisual';

interface AnalyticsViewProps {
  vehicles: Vehicle[];
  reviews: Review[];
  currency: CurrencyCode;
  initialMode?: 'insights' | 'compare';
  initialCompareId?: string;
  onSelectVehicle: (vehicleId: string) => void;
}

const BODY_CATEGORIES: BodyCategory[] = [
  'SUV',
  'Sedan',
  'Hatchback',
  'Electric',
  'Luxury',
  'Sports',
];

export function AnalyticsView({
  vehicles,
  reviews,
  currency,
  initialMode = 'insights',
  initialCompareId,
  onSelectVehicle,
}: AnalyticsViewProps) {
  const [mode, setMode] = useState<'insights' | 'compare'>(initialMode);
  const [leftId, setLeftId] = useState(initialCompareId ?? vehicles[0].id);
  const [rightId, setRightId] = useState(() => {
    const firstAlt = vehicles.find((v) => v.id !== (initialCompareId ?? vehicles[0].id));
    return firstAlt ? firstAlt.id : vehicles[1].id;
  });

  const stats = useMemo(() => {
    const rated = vehicles.map((v) => ({
      vehicle: v,
      rating: computeVehicleRating(v, reviews),
    }));

    const totalRatings = rated.reduce((sum, item) => sum + item.rating.count, 0);
    const weightedSum = rated.reduce(
      (sum, item) => sum + item.rating.average * item.rating.count,
      0
    );
    const overallAvg = totalRatings > 0 ? weightedSum / totalRatings : 0;

    const categoryRows = BODY_CATEGORIES.map((cat) => {
      const items = rated.filter((r) => r.vehicle.category === cat);
      const count = items.reduce((sum, i) => sum + i.rating.count, 0);
      const avg =
        count > 0
          ? items.reduce((sum, i) => sum + i.rating.average * i.rating.count, 0) / count
          : 0;
      return { category: cat, models: items.length, average: avg, count };
    }).sort((a, b) => b.average - a.average);

    const distribution: Record<1 | 2 | 3 | 4 | 5, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const item of rated) {
      ([1, 2, 3, 4, 5] as const).forEach((s) => {
        distribution[s] += item.rating.distribution[s];
      });
    }

    const leaderboard = [...rated]
      .sort((a, b) => b.rating.average - a.rating.average || b.rating.count - a.rating.count)
      .slice(0, 6);

    return {
      totalRatings,
      overallAvg,
      categoryRows,
      distribution,
      leaderboard,
      topCategory: categoryRows[0],
    };
  }, [vehicles, reviews]);

  const leftCar = vehicles.find((v) => v.id === leftId) ?? vehicles[0];
  const rightCar = vehicles.find((v) => v.id === rightId) ?? vehicles[1];
  const leftRating = computeVehicleRating(leftCar, reviews);
  const rightRating = computeVehicleRating(rightCar, reviews);

  const compareRows = [
    { label: 'Body Style', left: leftCar.category, right: rightCar.category },
    { label: 'Model Year', left: String(leftCar.year), right: String(rightCar.year) },
    {
      label: 'Price',
      left: formatPrice(leftCar, currency),
      right: formatPrice(rightCar, currency),
      winner:
        leftCar.priceUsd < rightCar.priceUsd
          ? 'left'
          : rightCar.priceUsd < leftCar.priceUsd
          ? 'right'
          : undefined,
    },
    {
      label: 'Community Rating',
      left: `${leftRating.average.toFixed(1)} / 5 (${formatCompactCount(leftRating.count)})`,
      right: `${rightRating.average.toFixed(1)} / 5 (${formatCompactCount(rightRating.count)})`,
      winner:
        leftRating.average > rightRating.average
          ? 'left'
          : rightRating.average > leftRating.average
          ? 'right'
          : undefined,
    },
    { label: 'Engine / Battery', left: leftCar.specs.engine, right: rightCar.specs.engine },
    { label: 'Power', left: leftCar.specs.power, right: rightCar.specs.power },
    { label: 'Torque', left: leftCar.specs.torque, right: rightCar.specs.torque },
    { label: 'Fuel Type', left: leftCar.specs.fuelType, right: rightCar.specs.fuelType },
    { label: 'Efficiency / Range', left: leftCar.specs.mileage, right: rightCar.specs.mileage },
    { label: 'Transmission', left: leftCar.specs.transmission, right: rightCar.specs.transmission },
    { label: 'Drivetrain', left: leftCar.specs.drivetrain, right: rightCar.specs.drivetrain },
    { label: 'Seating', left: leftCar.specs.seating, right: rightCar.specs.seating },
    {
      label: 'Ground Clearance',
      left: leftCar.specs.groundClearance,
      right: rightCar.specs.groundClearance,
    },
    { label: 'Boot Space', left: leftCar.specs.bootSpace, right: rightCar.specs.bootSpace },
    { label: 'Safety', left: leftCar.specs.safetyRating, right: rightCar.specs.safetyRating },
    { label: 'Warranty', left: leftCar.specs.warranty, right: rightCar.specs.warranty },
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-4 lg:pt-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            {mode === 'insights' ? 'Rating Analytics' : 'Compare Vehicles'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {mode === 'insights'
              ? 'Live averages and rankings computed from catalog ratings and your reviews.'
              : 'Evaluate two vehicles side by side across price, rating, and key specs.'}
          </p>
        </div>

        <div className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('insights')}
            className={`min-h-[38px] px-4 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              mode === 'insights' ? 'bg-[#0044E9] text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Insights
          </button>
          <button
            type="button"
            onClick={() => setMode('compare')}
            className={`min-h-[38px] px-4 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              mode === 'compare' ? 'bg-[#0044E9] text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Compare Cars
          </button>
        </div>
      </div>

      {mode === 'insights' ? (
        <>
          {/* 4 KPI tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {[
              { label: 'Vehicles cataloged', value: String(vehicles.length) },
              { label: 'Total ratings', value: formatCompactCount(stats.totalRatings) },
              { label: 'Overall average', value: `${stats.overallAvg.toFixed(2)} / 5` },
              {
                label: 'Top rated class',
                value: `${stats.topCategory.category} (${stats.topCategory.average.toFixed(1)})`,
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="rounded-2xl bg-white border border-slate-200/80 p-4 sm:p-5"
              >
                <p className="text-xs font-medium text-slate-500">{kpi.label}</p>
                <p className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Average rating by category */}
            <section className="lg:col-span-6 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Average rating by category
              </h2>
              <div className="mt-5 space-y-4">
                {stats.categoryRows.map((row) => {
                  const pct = Math.round((row.average / 5) * 100);
                  return (
                    <div key={row.category} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-semibold text-slate-800">
                          {row.category}{' '}
                          <span className="font-normal text-slate-500">
                            · {row.models} {row.models === 1 ? 'model' : 'models'}
                          </span>
                        </span>
                        <span className="font-bold text-slate-900 tabular-nums">
                          {row.average.toFixed(2)}
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 100 8"
                        preserveAspectRatio="none"
                        className="w-full h-2.5 rounded-full overflow-hidden"
                        aria-hidden="true"
                      >
                        <rect x="0" y="0" width="100" height="8" rx="4" fill="#E2E8F0" />
                        <rect x="0" y="0" width={pct} height="8" rx="4" fill="#0044E9" />
                      </svg>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Star distribution */}
            <section className="lg:col-span-6 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Overall star distribution
              </h2>
              <div className="mt-5 space-y-4">
                {([5, 4, 3, 2, 1] as const).map((star) => {
                  const count = stats.distribution[star];
                  const pct =
                    stats.totalRatings > 0 ? Math.round((count / stats.totalRatings) * 100) : 0;
                  return (
                    <div key={star} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-semibold text-slate-800 tabular-nums">
                          {star} {star === 1 ? 'star' : 'stars'}
                        </span>
                        <span className="text-slate-600 tabular-nums">
                          {count.toLocaleString('en-US')} ({pct}%)
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 100 8"
                        preserveAspectRatio="none"
                        className="w-full h-2.5 rounded-full overflow-hidden"
                        aria-hidden="true"
                      >
                        <rect x="0" y="0" width="100" height="8" rx="4" fill="#E2E8F0" />
                        <rect
                          x="0"
                          y="0"
                          width={pct}
                          height="8"
                          rx="4"
                          fill={star >= 4 ? '#0044E9' : star === 3 ? '#60A5FA' : '#94A3B8'}
                        />
                      </svg>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Top rated leaderboard */}
          <section className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden">
            <div className="px-5 sm:px-6 py-4 border-b border-slate-100">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Top rated leaderboard
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {stats.leaderboard.map(({ vehicle, rating }, idx) => (
                <button
                  key={vehicle.id}
                  type="button"
                  onClick={() => onSelectVehicle(vehicle.id)}
                  className="w-full px-5 sm:px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-[#F6F9FF] text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-6 text-sm font-bold text-slate-400 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <VehicleVisual
                      vehicle={vehicle}
                      compact
                      className="w-16 h-11 rounded-lg shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm sm:text-base font-bold text-slate-900 truncate">
                        {vehicle.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {vehicle.category} <span aria-hidden="true">·</span>{' '}
                        {formatPrice(vehicle, currency)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 text-sm font-bold text-slate-900 tabular-nums">
                        <Star className="w-4 h-4 fill-[#F5B700] text-[#F5B700]" />
                        <span>{rating.average.toFixed(1)}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 tabular-nums">
                        {formatCompactCount(rating.count)} ratings
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="space-y-6">
          {/* Vehicle selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Vehicle A', value: leftId, onChange: setLeftId, car: leftCar },
              { label: 'Vehicle B', value: rightId, onChange: setRightId, car: rightCar },
            ].map((slot) => (
              <div
                key={slot.label}
                className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-3"
              >
                <label className="block text-xs font-medium text-slate-500">{slot.label}</label>
                <select
                  aria-label={`Select ${slot.label}`}
                  value={slot.value}
                  onChange={(e) => slot.onChange(e.target.value)}
                  className="w-full min-h-[44px] px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 focus:bg-white focus:border-[#0044E9] focus:outline-none"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.year})
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => onSelectVehicle(slot.car.id)}
                  className="block w-full rounded-xl overflow-hidden cursor-pointer"
                >
                  <VehicleVisual vehicle={slot.car} className="w-full aspect-[16/10]" />
                </button>
              </div>
            ))}
          </div>

          {/* Comparison table */}
          <div className="rounded-2xl bg-white border border-slate-200/80 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[460px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-4 sm:px-5 w-1/3">Specification</th>
                  <th className="py-3.5 px-4 sm:px-5 w-1/3">{leftCar.name}</th>
                  <th className="py-3.5 px-4 sm:px-5 w-1/3">{rightCar.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {compareRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="py-3.5 px-4 sm:px-5 font-medium text-slate-500">
                      {row.label}
                    </th>
                    <td
                      className={`py-3.5 px-4 sm:px-5 tabular-nums ${
                        row.winner === 'left'
                          ? 'font-bold text-[#0B4CE6] bg-[#EEF4FF]/45'
                          : 'font-medium text-slate-900'
                      }`}
                    >
                      {row.left}
                    </td>
                    <td
                      className={`py-3.5 px-4 sm:px-5 tabular-nums ${
                        row.winner === 'right'
                          ? 'font-bold text-[#0B4CE6] bg-[#EEF4FF]/45'
                          : 'font-medium text-slate-900'
                      }`}
                    >
                      {row.right}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
