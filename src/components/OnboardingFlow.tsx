import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Star,
  User,
} from 'lucide-react';
import { MEDIA_ASSETS } from '../data/vehicles';
import { BrandLogo } from './BrandLogo';
import type { AppScreen } from '../types';

interface OnboardingFlowProps {
  screen: Extract<AppScreen, 'splash' | 'onboarding' | 'auth'>;
  onNavigate: (screen: AppScreen) => void;
  onCompleteOnboarding: (goTo: 'auth' | 'home') => void;
  onSignIn: (email: string, password: string) => Promise<string | null>;
  onSignUp: (name: string, email: string, password: string) => Promise<string | null>;
  onResetPassword: (email: string, newPassword: string) => Promise<string | null>;
  onContinueGuest: () => void;
  totalVehicles: number;
  totalReviews: number;
}

const SLIDES = [
  {
    titleLead: 'Explore.',
    titleMid: 'Rate.',
    titleAccent: 'Drive Better.',
    body: 'Discover vehicles, read reviews and share your experience!',
    image: MEDIA_ASSETS.carWhiteSedan,
    imageAlt: 'Alpine white BMW 3 Series sedan in a bright studio',
    imageClass: 'object-cover object-[50%_58%] scale-[1.12]',
  },
  {
    titleLead: 'Compare.',
    titleMid: 'Check.',
    titleAccent: 'Choose Smart.',
    body: 'Inspect verified specs, mileage, and prices side by side before you buy.',
    image: MEDIA_ASSETS.carBlueElectric,
    imageAlt: 'Glacier blue Hyundai Ioniq 5 electric SUV in a bright studio',
    imageClass: 'object-cover object-[50%_56%] scale-[1.12]',
  },
  {
    titleLead: 'Share.',
    titleMid: 'Review.',
    titleAccent: 'Help Drivers.',
    body: 'Post your real rating, write your driving story, and attach optional photos.',
    image: MEDIA_ASSETS.carBlackFortuner,
    imageAlt: 'Attitude black Toyota Fortuner on a sky-blue studio backdrop',
    imageClass: 'object-cover object-[50%_58%] scale-[1.08]',
  },
] as const;

export function OnboardingFlow({
  screen,
  onNavigate,
  onCompleteOnboarding,
  onSignIn,
  onSignUp,
  onResetPassword,
  onContinueGuest,
  totalVehicles,
  totalReviews,
}: OnboardingFlowProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  /* ---------------- SCREEN 1: SPLASH ---------------- */
  if (screen === 'splash') {
    return (
      <div className="relative min-h-screen w-full overflow-hidden bg-[#01071A] text-white flex flex-col">
        {/* Mobile: full-bleed electric-blue BMW M4 + skyline poster matching Screen 1 */}
        <div className="lg:hidden absolute inset-0">
          <img
            src={MEDIA_ASSETS.splashBlueBmw}
            alt="Electric blue BMW M4 parked in front of a glowing blue night city skyline"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#01071A]/90 via-transparent to-[#01071A]/95" />
        </div>

        {/* Desktop: deep midnight blue stage with full uncropped BMW M4 poster on right */}
        <div className="hidden lg:block absolute inset-0 bg-[radial-gradient(circle_at_70%_48%,rgba(0,82,255,0.28),transparent_55%)]" />

        <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-8 lg:py-10 flex flex-col justify-between">
          {/* Desktop top bar */}
          <div className="hidden lg:flex items-center justify-between">
            <BrandLogo tone="dark" size="md" />
            <button
              type="button"
              onClick={() => onCompleteOnboarding('home')}
              className="min-h-[44px] px-4 text-sm font-medium text-blue-200 hover:text-white transition-colors cursor-pointer"
            >
              Skip to Home
            </button>
          </div>

          {/* Mobile top centered logo */}
          <div className="lg:hidden flex flex-col items-center pt-10 text-center">
            <BrandLogo tone="dark" size="lg" layout="stacked" />
            <p className="mt-3 text-sm font-medium tracking-wide text-blue-100">
              Rate <span aria-hidden="true" className="mx-1.5 text-blue-400">·</span> Review{' '}
              <span aria-hidden="true" className="mx-1.5 text-blue-400">·</span> Choose
            </p>
          </div>

          {/* Desktop 2-column split */}
          <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-center my-auto py-4">
            <div className="col-span-6 space-y-6">
              <p className="text-sm font-medium tracking-wide text-[#4C95FF]">
                Rate <span aria-hidden="true" className="mx-2 text-blue-500">·</span> Review{' '}
                <span aria-hidden="true" className="mx-2 text-blue-500">·</span> Choose
              </p>
              <h1 className="font-display text-5xl xl:text-6xl font-bold tracking-tight leading-[1.06] text-balance text-white">
                Explore. Rate.{' '}
                <span className="text-[#388BFF]">Drive Better.</span>
              </h1>
              <p className="text-lg text-slate-200 leading-relaxed max-w-md">
                Find the best vehicle with real reviews. Discover cars, compare specifications, and
                share your experience.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('onboarding')}
                  className="min-h-[52px] px-8 py-3 rounded-full bg-[#0044E9] hover:bg-[#1362FF] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center gap-2.5 transition-all shadow-lg shadow-[#0044E9]/40 cursor-pointer"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onCompleteOnboarding('auth')}
                  className="min-h-[52px] px-6 py-3 rounded-full border border-white/25 bg-white/5 hover:bg-white/12 text-white font-medium text-base transition-colors cursor-pointer"
                >
                  Sign In
                </button>
              </div>

              <div className="pt-6 border-t border-white/12 flex items-center gap-6 text-sm text-blue-100/90">
                <span>
                  <strong className="font-semibold text-white tabular-nums">{totalVehicles}</strong>{' '}
                  vehicles
                </span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>
                  <strong className="font-semibold text-white tabular-nums">8</strong> categories
                </span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>
                  <strong className="font-semibold text-white tabular-nums">
                    {totalReviews.toLocaleString('en-US')}+
                  </strong>{' '}
                  ratings
                </span>
              </div>
            </div>

            <div className="col-span-6 flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-[3/4] rounded-[36px] overflow-hidden ring-1 ring-white/15 shadow-2xl shadow-[#0044E9]/30">
                <img
                  src={MEDIA_ASSETS.splashBlueBmw}
                  alt="Electric blue BMW M4 parked against a glowing blue city skyline"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#01071A]/75 via-transparent to-[#01071A]/85" />
                <div className="absolute top-8 inset-x-0 flex flex-col items-center text-center">
                  <BrandLogo tone="dark" size="md" layout="stacked" />
                  <p className="mt-1.5 text-xs text-blue-100/90">Rate · Review · Choose</p>
                </div>
                <div className="absolute bottom-7 inset-x-6 text-center">
                  <p className="font-display text-lg font-semibold leading-snug text-white">
                    Find the Best Vehicle with Real Reviews
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile bottom CTA */}
          <div className="lg:hidden flex flex-col items-center text-center pb-5 pt-28">
            <h1 className="font-display text-xl font-semibold leading-snug text-white text-balance max-w-[240px]">
              Find the Best Vehicle with Real Reviews
            </h1>
            <button
              type="button"
              onClick={() => onNavigate('onboarding')}
              className="mt-5 w-full max-w-xs min-h-[52px] px-6 py-3.5 rounded-full bg-[#0044E9] hover:bg-[#1362FF] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2.5 transition-all shadow-lg shadow-[#0044E9]/40 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="mt-3.5 flex items-center gap-4 text-sm text-blue-100">
              <button
                type="button"
                onClick={() => onCompleteOnboarding('home')}
                className="min-h-[44px] px-2 font-medium hover:text-white cursor-pointer"
              >
                Explore Cars
              </button>
              <span aria-hidden="true" className="text-white/30">
                ·
              </span>
              <button
                type="button"
                onClick={() => onCompleteOnboarding('auth')}
                className="min-h-[44px] px-2 font-medium hover:text-white cursor-pointer"
              >
                Sign In
              </button>
            </div>
          </div>

          <div className="hidden lg:block h-2" />
        </div>
      </div>
    );
  }

  /* ---------------- SCREEN 2: ONBOARDING ---------------- */
  if (screen === 'onboarding') {
    const current = SLIDES[slideIndex];
    const isLast = slideIndex === SLIDES.length - 1;

    return (
      <div className="min-h-screen w-full bg-white flex flex-col justify-between">
        <div className="w-full max-w-5xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between">
          {slideIndex > 0 ? (
            <button
              type="button"
              onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
              aria-label="Previous slide"
              className="min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          ) : (
            <div className="w-11" />
          )}
          <button
            type="button"
            onClick={() => onCompleteOnboarding('home')}
            className="min-h-[44px] px-3 text-sm font-bold text-[#0044E9] hover:text-[#0035BD] cursor-pointer"
          >
            Skip
          </button>
        </div>

        <div className="flex-1 w-full max-w-5xl mx-auto px-6 sm:px-10 py-2 flex flex-col items-center justify-center text-center">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.12] text-balance">
            <span className="text-[#0044E9]">{current.titleLead}</span>{' '}
            <span className="text-slate-950">{current.titleMid}</span>
            <br />
            <span className="text-[#1976FF]">{current.titleAccent}</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-sm leading-relaxed">
            {current.body}
          </p>

          {/* Iconic Figma Screen 2 composition: 5 stars + sleek dark phone frame + glowing blue backdrop + real car */}
          <div className="relative mt-8 w-full max-w-[340px] sm:max-w-[420px] pt-6 pb-4 flex flex-col items-center">
            {/* Soft radial electric-blue ambient glow */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-12 bottom-6 rounded-full bg-[radial-gradient(circle,rgba(25,118,255,0.42)_0%,rgba(147,197,253,0.22)_50%,transparent_75%)] blur-xl pointer-events-none"
            />
            {/* Decorative soft blue circles matching Screen 2 */}
            <div
              aria-hidden="true"
              className="absolute left-4 sm:left-8 top-24 w-12 h-12 rounded-full bg-gradient-to-br from-[#60A5FA] to-[#1D63FF] opacity-80 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute right-4 sm:right-8 top-20 w-10 h-10 rounded-full bg-gradient-to-br from-[#93C5FD] to-[#2563EB] opacity-80 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute left-8 sm:left-14 top-40 w-8 h-8 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#0044E9] opacity-65 pointer-events-none"
            />

            {/* Floating 5-star white pill */}
            <div className="relative z-20 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-2xl bg-white shadow-lg shadow-slate-900/10 border border-slate-100 -mb-5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-6 h-6 fill-[#FFC107] text-[#FFC107]" />
              ))}
            </div>

            {/* Upright dark phone frame behind the car */}
            <div className="relative z-10 w-44 sm:w-52 h-48 sm:h-56 rounded-[30px] bg-gradient-to-b from-[#0A1024] via-[#060B1A] to-[#0F1B3D] ring-4 ring-slate-700/80 shadow-2xl flex flex-col items-center pt-3">
              <span className="w-14 h-3 rounded-full bg-black/90 block" aria-hidden="true" />
            </div>

            {/* Overlapping crisp real car showcase */}
            <div className="relative z-20 -mt-28 sm:-mt-32 w-full rounded-3xl overflow-hidden bg-white shadow-2xl shadow-[#0044E9]/20 border border-white ring-1 ring-slate-200/70">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full ${current.imageClass}`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Pagination dots & Next pill CTA */}
        <div className="w-full max-w-md mx-auto px-6 pb-8 pt-2 flex flex-col items-center gap-5">
          <div className="flex items-center gap-2" role="tablist" aria-label="Onboarding slides">
            {SLIDES.map((s, idx) => (
              <button
                key={s.titleAccent}
                type="button"
                role="tab"
                aria-selected={idx === slideIndex}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setSlideIndex(idx)}
                className="min-h-[32px] px-1 flex items-center cursor-pointer"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-200 ${
                    idx === slideIndex ? 'w-7 bg-[#0044E9]' : 'w-2 bg-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              if (isLast) {
                onCompleteOnboarding('auth');
              } else {
                setSlideIndex((i) => i + 1);
              }
            }}
            className="w-full max-w-xs min-h-[52px] px-6 py-3.5 rounded-full bg-[#0044E9] hover:bg-[#0035BD] active:scale-[0.98] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#0044E9]/30 cursor-pointer"
          >
            <span>{isLast ? 'Continue' : 'Next'}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  /* ---------------- SCREEN 3: SIGN IN / SIGN UP ---------------- */
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);
    try {
      if (authMode === 'signin') {
        const err = await onSignIn(email, password);
        if (err) setError(err);
      } else if (authMode === 'signup') {
        const err = await onSignUp(name, email, password);
        if (err) setError(err);
      } else {
        const err = await onResetPassword(email, password);
        if (err) {
          setError(err);
        } else {
          setNotice('Password updated for your local account. You can sign in now.');
          setPassword('');
          setAuthMode('signin');
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white grid grid-cols-1 lg:grid-cols-12">
      {/* Desktop left visual panel */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#01071A] text-white flex-col justify-between p-12 overflow-hidden">
        <img
          src={MEDIA_ASSETS.splashBlueBmw}
          alt="Electric blue BMW M4 against a glowing blue city skyline"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#01071A]/95 via-[#021242]/45 to-[#01071A]/75" />
        <div className="relative z-10">
          <BrandLogo tone="dark" size="md" />
        </div>
        <div className="relative z-10 max-w-md">
          <h2 className="font-display text-4xl font-bold tracking-tight leading-tight text-balance">
            Explore. Rate. Drive Better.
          </h2>
          <p className="mt-3 text-base text-slate-200 leading-relaxed">
            Save favorite cars, write detailed driving reviews with optional photos, and compare
            specifications side by side.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('splash')}
            className="mt-6 min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-blue-200 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to welcome</span>
          </button>
        </div>
      </div>

      {/* Pure white Screen 3 form with sweeping blue bottom wave */}
      <div className="lg:col-span-6 relative flex flex-col justify-between bg-white px-6 sm:px-12 py-6 overflow-hidden">
        <div className="relative z-10 flex items-center justify-between lg:justify-end">
          <button
            type="button"
            onClick={() => onNavigate('splash')}
            aria-label="Back to welcome screen"
            className="lg:hidden min-h-[44px] min-w-[44px] -ml-2 flex items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={onContinueGuest}
            className="min-h-[44px] px-3 text-sm font-semibold text-[#0044E9] hover:text-[#0035BD] cursor-pointer"
          >
            Skip
          </button>
        </div>

        <div className="relative z-10 w-full max-w-sm mx-auto my-auto py-6 pb-16">
          <div className="flex justify-center mb-8">
            <BrandLogo tone="light" size="lg" layout="stacked" />
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
            {authMode === 'signin'
              ? 'Welcome back !'
              : authMode === 'signup'
              ? 'Create account'
              : 'Reset password'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {authMode === 'signin'
              ? 'Sign in to continue'
              : authMode === 'signup'
              ? 'Create your local DriveRate profile'
              : 'Set a new password for your local account'}
          </p>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {notice && (
            <div
              role="status"
              className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
            >
              {notice}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
            {authMode === 'signup' && (
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  aria-label="Full Name"
                  autoComplete="name"
                  className="w-full min-h-[50px] pl-11 pr-4 rounded-full border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0044E9] focus:outline-none focus:ring-2 focus:ring-[#0044E9]/15"
                />
              </div>
            )}

            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                aria-label="Email Address"
                autoComplete="email"
                className="w-full min-h-[50px] pl-11 pr-4 rounded-full border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0044E9] focus:outline-none focus:ring-2 focus:ring-[#0044E9]/15"
              />
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={authMode === 'forgot' ? 'New Password' : 'Password'}
                aria-label={authMode === 'forgot' ? 'New Password' : 'Password'}
                autoComplete={authMode === 'signin' ? 'current-password' : 'new-password'}
                className="w-full min-h-[50px] pl-11 pr-12 rounded-full border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0044E9] focus:outline-none focus:ring-2 focus:ring-[#0044E9]/15"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {authMode === 'signin' && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('forgot');
                    setError(null);
                    setNotice(null);
                  }}
                  className="text-xs font-semibold text-[#0044E9] hover:underline py-1 cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[50px] rounded-full bg-[#0044E9] hover:bg-[#0035BD] active:scale-[0.98] disabled:opacity-60 text-white font-semibold text-base transition-all shadow-lg shadow-[#0044E9]/25 cursor-pointer"
            >
              {submitting
                ? 'Please wait...'
                : authMode === 'signin'
                ? 'Sign in'
                : authMode === 'signup'
                ? 'Sign up'
                : 'Update password'}
            </button>

            <button
              type="button"
              onClick={onContinueGuest}
              className="w-full min-h-[46px] rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium text-sm transition-colors cursor-pointer"
            >
              Continue as guest
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            {authMode === 'signin' ? (
              <>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signup');
                    setError(null);
                    setNotice(null);
                  }}
                  className="font-bold text-[#0044E9] hover:underline cursor-pointer"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signin');
                    setError(null);
                    setNotice(null);
                  }}
                  className="font-bold text-[#0044E9] hover:underline cursor-pointer"
                >
                  Sign in
                </button>
              </>
            )}
          </p>

          <p className="mt-3 text-center text-[11px] text-slate-400">
            Saved locally on this device.
          </p>
        </div>

        {/* Sweeping vivid blue bottom waves matching Screen 3 */}
        <svg
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 left-0 right-0 w-full h-20 sm:h-24 pointer-events-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 96C260 22 540 148 900 76C1160 24 1320 20 1440 48V160H0V96Z"
            fill="#60A5FA"
            fillOpacity="0.35"
          />
          <path
            d="M0 118C320 56 680 156 1060 88C1240 56 1360 52 1440 72V160H0V118Z"
            fill="#1976FF"
            fillOpacity="0.55"
          />
          <path
            d="M0 136C380 96 760 164 1140 110C1290 88 1380 88 1440 100V160H0V136Z"
            fill="#0044E9"
            fillOpacity="0.85"
          />
        </svg>
      </div>
    </div>
  );
}
