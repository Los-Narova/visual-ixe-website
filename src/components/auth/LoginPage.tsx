import React, { useEffect, useState } from 'react';
import { Link, useRouter } from '../../lib/router/RouterContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { redirectAfterAuth } from '../../lib/platform/platformApi.ts';
import { Eye, EyeOff, Lock, Mail, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';

export function LoginPage() {
  const { login, isAuthenticated, isLoading } = useAuth();
  const { search } = useRouter();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Check if there was a redirect query parameter
  const searchParams = new URLSearchParams(search);
  const redirectTarget = searchParams.get('redirect') || '/app';
  const reason = searchParams.get('reason');
  const loggedOut = searchParams.get('logged_out') === '1';

  useEffect(() => {
    if (isLoading || !isAuthenticated || loggedOut || isSubmitting) return;
    void redirectAfterAuth(redirectTarget);
  }, [isAuthenticated, isLoading, loggedOut, isSubmitting, redirectTarget]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!identifier.trim()) {
      setError('Please enter your email or username');
      return;
    }
    if (!password) {
      setError('Please enter your password');
      return;
    }

    setIsSubmitting(true);
    const result = await login(identifier, password, remember);

    if (result.success) {
      // Hand off to the real platform, resuming at the persisted onboarding
      // stage (completed users land on /app; incomplete users never see a
      // registration screen again).
      await redirectAfterAuth(redirectTarget);
      return;
    }

    setIsSubmitting(false);
    setError(result.error || 'Invalid credentials');
  };

  if (!isLoading && isAuthenticated && !loggedOut && !isSubmitting) {
    return (
      <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center py-12 px-6">
        <div className="w-full max-w-md glass-panel rounded-3xl p-8 text-center space-y-3">
          <div className="w-3 h-3 rounded-full bg-[#2865AD] animate-ping mx-auto"></div>
          <h1 className="text-lg font-bold text-[#172B45]">Entering your Second Self</h1>
          <p className="text-xs text-[#4E6A8C]">You are already signed in. Redirecting to VISUAL-IXE…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-md glass-panel rounded-3xl p-8 md:p-10 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 text-lg font-bold text-[#172B45]">
            <img src="/images/orbitseize-icon-144.png" alt="" width="28" height="28" className="h-7 w-7 rounded-full object-cover ring-1 ring-white/70 shadow-[0_3px_10px_rgba(23,62,112,0.25)]" />
            VISUAL-IXE
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-[#172B45]">Sign In to Second Self</h1>
          <p className="text-xs text-[#4E6A8C]">
            Enter your credentials to access your private cognitive sanctuary.
          </p>
        </div>

        {/* Informative banners if redirected */}
        {loggedOut && (
          <div className="p-3 bg-[#EAF5FF] border border-[#2865AD]/20 rounded-lg text-xs text-[#2865AD] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>You have been securely signed out of VISUAL-IXE.</span>
          </div>
        )}

        {reason === 'auth_required' && (
          <div className="p-3 bg-[#EAF5FF] border border-[#2865AD]/20 rounded-lg text-xs text-[#2865AD] flex items-center gap-2">
            <Lock className="w-4 h-4 shrink-0" />
            <span>Please authenticate to access the protected application.</span>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-identifier" className="block text-xs font-semibold text-[#172B45] mb-1.5">
              Email or Username
            </label>
            <div className="relative">
              <input
                id="login-identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="alex.vance@example.com"
                className="w-full pl-10 pr-4 py-2.5 bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)] rounded-lg text-sm text-[#172B45] focus:outline-none focus:border-[#2865AD] focus:bg-white transition-colors"
                autoComplete="username"
              />
              <Mail className="w-4 h-4 text-[#4E6A8C] absolute left-3.5 top-3" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="login-password" className="block text-xs font-semibold text-[#172B45]">
                Password
              </label>
              <Link
                href="/forgot-password"
                className="text-xs text-[#2865AD] hover:text-[#173E70] transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)] rounded-lg text-sm text-[#172B45] focus:outline-none focus:border-[#2865AD] focus:bg-white transition-colors"
                autoComplete="current-password"
              />
              <Lock className="w-4 h-4 text-[#4E6A8C] absolute left-3.5 top-3" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-[#4E6A8C] hover:text-[#172B45]"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-[#4E6A8C]">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-[rgba(23,62,112,0.12)] text-[#2865AD] focus:ring-[#2865AD]"
              />
              <span>Remember session</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] disabled:opacity-50 transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Sign Up Link */}
        <div className="text-center text-xs text-[#4E6A8C]">
          Do not have an account yet?{' '}
          <Link href="/signup" className="font-semibold text-[#2865AD] hover:underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
