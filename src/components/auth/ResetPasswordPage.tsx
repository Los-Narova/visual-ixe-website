import React, { useState } from 'react';
import { Link, useRouter } from '../../lib/router/RouterContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { validatePassword, validatePasswordConfirmation, validateToken } from '../../lib/auth/validation.ts';
import { Eye, EyeOff, Lock, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export function ResetPasswordPage() {
  const { resetPassword } = useAuth();
  const { search, navigate } = useRouter();

  const searchParams = new URLSearchParams(search);
  const tokenParam = searchParams.get('token') || '';

  const [token, setToken] = useState(tokenParam);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetCompleted, setResetCompleted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const tokenCheck = validateToken(token);
    if (!tokenCheck.isValid) {
      setError(tokenCheck.error || 'Invalid reset token');
      return;
    }

    const passCheck = validatePassword(newPassword);
    if (!passCheck.isValid) {
      setError(passCheck.error || 'Password does not meet requirements');
      return;
    }

    const confirmCheck = validatePasswordConfirmation(newPassword, confirmPassword);
    if (!confirmCheck.isValid) {
      setError(confirmCheck.error || 'Passwords do not match');
      return;
    }

    setIsSubmitting(true);
    const result = await resetPassword(token, newPassword);
    setIsSubmitting(false);

    if (result.success) {
      setResetCompleted(true);
    } else {
      setError(result.error || 'Password reset failed');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-md glass-panel rounded-3xl p-8 md:p-10 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 text-lg font-bold text-[#172B45]">
            <img src="/images/orbitseize-icon-144.png" alt="" width="28" height="28" className="h-7 w-7 rounded-full object-cover ring-1 ring-white/70 shadow-[0_3px_10px_rgba(23,62,112,0.25)]" />
            VISUAL-IXE
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-[#172B45]">Reset Password</h1>
          <p className="text-xs text-[#4E6A8C]">
            Specify a secure new password for your account.
          </p>
        </div>

        {resetCompleted ? (
          <div className="space-y-5 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#172B45]">Password Updated</h2>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                Your password has been successfully reset. You may now sign in using your new credentials.
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/login"
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] transition-colors flex items-center justify-center gap-2"
              >
                <span>Proceed to Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Token */}
            <div>
              <label htmlFor="reset-token" className="block text-xs font-semibold text-[#172B45] mb-1.5">
                Reset Token
              </label>
              <input
                id="reset-token"
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Enter reset token or use URL link"
                className="w-full px-4 py-2.5 bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)] rounded-lg text-sm text-[#172B45] focus:outline-none focus:border-[#2865AD] focus:bg-white font-mono text-xs transition-colors"
              />
            </div>

            {/* New Password */}
            <div>
              <label htmlFor="reset-new-password" className="block text-xs font-semibold text-[#172B45] mb-1.5">
                New Password
              </label>
              <div className="relative">
                <input
                  id="reset-new-password"
                  type={showPassword ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full pl-10 pr-10 py-2.5 bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)] rounded-lg text-sm text-[#172B45] focus:outline-none focus:border-[#2865AD] focus:bg-white transition-colors"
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

            {/* Confirm Password */}
            <div>
              <label htmlFor="reset-confirm-password" className="block text-xs font-semibold text-[#172B45] mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  id="reset-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)] rounded-lg text-sm text-[#172B45] focus:outline-none focus:border-[#2865AD] focus:bg-white transition-colors"
                />
                <Lock className="w-4 h-4 text-[#4E6A8C] absolute left-3.5 top-3" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] disabled:opacity-50 transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Validating & Updating...</span>
              ) : (
                <>
                  <span>Save New Password</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
