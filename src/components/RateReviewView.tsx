import { useRef, useState } from 'react';
import { ArrowLeft, Camera, Star, X } from 'lucide-react';
import { compressImageFile } from '../utils/storage';
import type { Review, Vehicle } from '../types';
import { StarInput } from './StarRating';
import { VehicleVisual } from './VehicleVisual';

interface RateReviewViewProps {
  vehicles: Vehicle[];
  initialVehicleId: string;
  editingReview: Review | null;
  onBack: () => void;
  onSubmit: (payload: {
    reviewId?: string;
    vehicleId: string;
    rating: number;
    title: string;
    comment: string;
    photoDataUrl?: string;
  }) => void;
}

export function RateReviewView({
  vehicles,
  initialVehicleId,
  editingReview,
  onBack,
  onSubmit,
}: RateReviewViewProps) {
  const [vehicleId, setVehicleId] = useState(
    editingReview?.vehicleId ?? initialVehicleId ?? vehicles[0].id
  );
  const [rating, setRating] = useState(editingReview?.rating ?? 4);
  const [title, setTitle] = useState(editingReview?.title ?? '');
  const [comment, setComment] = useState(editingReview?.comment ?? '');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>(
    editingReview?.photoDataUrl
  );
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedVehicle = vehicles.find((v) => v.id === vehicleId) ?? vehicles[0];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const compressed = await compressImageFile(file, 540, 0.72);
      setPhotoDataUrl(compressed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to attach this photo.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (rating < 1 || rating > 5) {
      setError('Please select a star rating between 1 and 5.');
      return;
    }
    if (comment.trim().length < 10) {
      setError('Please share at least 10 characters about your driving experience.');
      return;
    }
    onSubmit({
      reviewId: editingReview?.id,
      vehicleId: selectedVehicle.id,
      rating,
      title: title.trim(),
      comment: comment.trim(),
      photoDataUrl,
    });
  };

  return (
    <div className="max-w-xl mx-auto px-5 sm:px-6 pt-4 lg:pt-8 pb-10 bg-white">
      {/* Centered header matching Screen 7 */}
      <div className="grid grid-cols-[44px_1fr_44px] items-center mb-6">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full text-slate-900 hover:bg-slate-100 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-center font-display text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
          {editingReview ? 'Edit Review' : 'Rate & Review'}
        </h1>
        <div className="w-11" />
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Top vehicle row matching Screen 7 (rounded sky-blue thumbnail card + details) */}
        <div className="flex items-center gap-4">
          <div
            className={`w-36 h-24 sm:w-44 sm:h-28 rounded-2xl overflow-hidden bg-gradient-to-b ${selectedVehicle.studioAccent} shrink-0 shadow-xs`}
          >
            <VehicleVisual
              vehicle={selectedVehicle}
              mode="detail"
              transparentBg={Boolean(selectedVehicle.detailBlendOnLight)}
              className="w-full h-full"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-950 truncate">
              {selectedVehicle.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5 truncate">
              {selectedVehicle.subtitle} <span aria-hidden="true">·</span>{' '}
              <span className="tabular-nums">{selectedVehicle.year}</span>
            </p>
            {!editingReview && (
              <div className="mt-2.5">
                <label htmlFor="review-vehicle-select" className="sr-only">
                  Choose vehicle to review
                </label>
                <select
                  id="review-vehicle-select"
                  value={vehicleId}
                  onChange={(e) => setVehicleId(e.target.value)}
                  className="max-w-full min-h-[36px] px-3 rounded-full bg-[#F1F5FF] border border-[#DCE7FF] text-xs font-semibold text-slate-800 focus:border-[#0044E9] focus:outline-none"
                >
                  {vehicles.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.year})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </div>
        )}

        {/* Your Rating */}
        <div>
          <h3 className="font-display text-base font-bold text-[#0044E9] mb-1">Your Rating</h3>
          <StarInput value={rating} onChange={setRating} />
        </div>

        {/* Write your Review (soft periwinkle-blue rounded box matching Screen 7) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="review-comment"
              className="font-display text-base font-bold text-[#0044E9]"
            >
              Write your Review
            </label>
            <span className="text-xs text-slate-400 tabular-nums">{comment.length}/800</span>
          </div>

          <input
            id="review-title"
            type="text"
            maxLength={90}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Headline (optional)"
            aria-label="Review headline"
            className="w-full min-h-[44px] px-4 rounded-xl bg-[#EEF4FF] border border-[#C6DAFF] text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:border-[#0044E9] focus:outline-none"
          />

          <textarea
            id="review-comment"
            required
            rows={5}
            maxLength={800}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience..."
            className="w-full p-4 rounded-2xl bg-[#C7DCFF]/85 border border-[#A8C8FF] text-sm text-slate-900 placeholder:text-slate-700 focus:bg-[#EEF4FF] focus:border-[#0044E9] focus:outline-none resize-y leading-relaxed"
          />
        </div>

        {/* Add photo (Optional) dashed box matching Screen 7 */}
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          {photoDataUrl ? (
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-50">
              <img
                src={photoDataUrl}
                alt="Attached vehicle photo preview"
                className="w-full max-h-64 object-cover"
              />
              <button
                type="button"
                onClick={() => setPhotoDataUrl(undefined)}
                aria-label="Remove attached photo"
                className="absolute top-3 right-3 min-h-[38px] min-w-[38px] rounded-full bg-slate-900/80 text-white flex items-center justify-center hover:bg-slate-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
              className="w-full min-h-[124px] rounded-2xl border-2 border-dashed border-slate-400 hover:border-[#0044E9] bg-white hover:bg-[#F4F7FE] flex flex-col items-center justify-center gap-1 text-slate-900 transition-colors cursor-pointer"
            >
              <Camera className="w-7 h-7 text-slate-800" />
              <span className="mt-1 text-sm font-bold">
                {uploading ? 'Processing photo...' : 'Add photo'}
              </span>
              <span className="text-xs text-slate-500">(Optional)</span>
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="w-full min-h-[52px] rounded-full bg-[#0044E9] hover:bg-[#0035BD] active:scale-[0.98] disabled:opacity-60 text-white font-semibold text-base inline-flex items-center justify-center gap-2 shadow-lg shadow-[#0044E9]/30 transition-all cursor-pointer"
        >
          <span>{editingReview ? 'Save Changes' : 'Submit Review'}</span>
          <Star className="w-4 h-4 fill-white" />
        </button>
      </form>
    </div>
  );
}
