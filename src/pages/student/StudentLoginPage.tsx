import React, { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  Mail,
  Lock,
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  MapPin,
  ShieldCheck,
  Loader2,
} from 'lucide-react';
import { AuthBackdropLayout } from '../../components/layouts/AuthBackdropLayout';
import { useLab } from '../../context/LabContext';

function getSafeRedirect(from: unknown): string {
  if (
    typeof from === 'string' &&
    from.startsWith('/') &&
    !from.startsWith('//') &&
    from !== '/login' &&
    from !== '/admin/login'
  ) {
    return from;
  }
  return '/student/dashboard';
}

export const StudentLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const { signIn, isAuthenticated, authLoading, authError, sections, settings } = useLab();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const redirectTo = getSafeRedirect(
    (location.state as { from?: string } | null)?.from
  );

  if (!authLoading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) {
      setError('Please enter your staff email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    setSubmitting(true);
    const res = await signIn(cleanEmail, password);
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'Invalid email or password.');
      return;
    }

    navigate(redirectTo, { replace: true });
  };

  const displayError = error || authError;

  const totalSeats = sections.reduce((sum, s) => sum + s.totalSeats, 0);

  const leftHero = (
    <div className="max-w-xl space-y-6">
      <div className="space-y-3">
        <p className="inline-flex items-center gap-2 text-xs font-semibold text-teal-300 tracking-wide">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>{settings.institutionName} · Vedam, Gurugram</span>
        </p>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12] drop-shadow-sm">
          Innovation Lab check-in, checkout, and live attendance
        </h1>

        <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
          Sign in with your authorized staff account to register students, record
          check-ins and check-outs across Robo Station, Drone Dock, and AI Zone, and view
          the daily attendance sheet in IST.
        </p>
      </div>

      {/* Facility Zones Overview */}
      <div className="pt-6 border-t border-white/20">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <span className="text-xs font-medium text-slate-300">
            Specialized Engineering Zones
          </span>
          <span className="text-xs font-mono font-semibold text-teal-300 tabular-nums">
            {totalSeats} total workstations
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {sections.map((sec, idx) => (
            <motion.div
              key={sec.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.38,
                delay: 0.12 + idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="p-3.5 rounded-xl bg-[#091426]/55 backdrop-blur-md border border-white/15"
            >
              <p className="text-sm font-semibold text-white truncate">{sec.name}</p>
              <p className="text-xs font-mono text-teal-300 tabular-nums mt-0.5">
                {sec.totalSeats} seats
              </p>
              <p className="text-[11px] text-slate-300 mt-1 truncate">
                {sec.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <p className="text-xs text-slate-300/90 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span>Permanent PostgreSQL Records</span>
        <span aria-hidden="true">·</span>
        <span>IST (12-Hour) Timestamps</span>
        <span aria-hidden="true">·</span>
        <span>Daily Sheet Ready</span>
      </p>
    </div>
  );

  return (
    <AuthBackdropLayout activeRoute="login" showNav={false} leftContent={leftHero}>
      <section className="bg-white/95 backdrop-blur-xl border border-white/60 shadow-[0_24px_60px_-15px_rgba(9,20,38,0.5)] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-700 mb-3">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Staff Authentication Required</span>
          </div>

          <h2 className="text-2xl font-bold text-[#091426] tracking-tight">
            Sign in to InnoLab
          </h2>
          <p className="text-sm text-slate-500 mt-1.5 leading-relaxed">
            Enter your staff email and password to access student registration, check-in,
            check-out, and daily attendance logs.
          </p>

          {displayError && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              role="alert"
              className="mt-5 p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <div>
                <p className="font-semibold">Sign In Error</p>
                <p className="mt-0.5 leading-relaxed">{displayError}</p>
              </div>
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="staff-email"
                className="block text-xs font-semibold text-[#091426] mb-1.5"
              >
                Staff Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="staff-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="staff@college.edu"
                  autoComplete="email"
                  disabled={submitting}
                  required
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#091426] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/25 focus:border-[#091426] disabled:bg-slate-50 disabled:text-slate-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="staff-password"
                className="block text-xs font-semibold text-[#091426] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="staff-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  disabled={submitting}
                  required
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-slate-300 bg-white text-sm text-[#091426] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/25 focus:border-[#091426] disabled:bg-slate-50 disabled:text-slate-400 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  disabled={submitting}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-slate-400 hover:text-[#091426] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <motion.button
              whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-4 rounded-lg bg-[#091426] hover:bg-[#132544] disabled:bg-slate-400 disabled:cursor-not-allowed text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In…</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>
          </form>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
          Public sign-up is disabled. Staff accounts are created and managed directly by
          the lab administrator in the Supabase Auth dashboard.
        </div>
      </section>
    </AuthBackdropLayout>
  );
};
