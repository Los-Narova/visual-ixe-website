import React, { useEffect, useState } from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { redirectAfterAuth } from '../../lib/platform/platformApi.ts';
import {
  validateFullName,
  validateEmail,
  validatePassword,
  validatePasswordConfirmation,
} from '../../lib/auth/validation.ts';
import { Eye, EyeOff, Lock, Mail, User as UserIcon, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';

export function SignupPage() {
  const { signup, isAuthenticated, isLoading } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  useEffect(() => {
    if (isLoading || !isAuthenticated || registrationSuccess || isSubmitting) return;
    void redirectAfterAuth();
  }, [isAuthenticated, isLoading, registrationSuccess, isSubmitting]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { [key: string]: string } = {};

    const nameCheck = validateFullName(fullName);
    if (!nameCheck.isValid) newErrors.fullName = nameCheck.error || '';

    const emailCheck = validateEmail(email);
    if (!emailCheck.isValid) newErrors.email = emailCheck.error || '';

    const passCheck = validatePassword(password);
    if (!passCheck.isValid) newErrors.password = passCheck.error || '';

    const confirmCheck = validatePasswordConfirmation(password, confirmPassword);
    if (!confirmCheck.isValid) newErrors.confirmPassword = confirmCheck.error || '';

    if (!agreeTerms) {
      newErrors.agreeTerms = 'You must accept the Terms and Privacy Policy to proceed.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const result = await signup(fullName, email, password);

    if (result.success) {
      // Direct handoff: the platform account and session already exist, so
      // the new user continues at the Basic Name Landing Page (/welcome) —
      // no return to Login/Begin or email-verification screens.
      setRegistrationSuccess(true);
      await redirectAfterAuth();
      return;
    }

    setIsSubmitting(false);
    setErrors({ form: result.error || 'Registration failed. Please try again.' });
  };

  if (registrationSuccess) {
    return (
      <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center py-12 px-6">
        <div className="w-full max-w-md glass-panel rounded-3xl p-8 md:p-10 text-center space-y-6">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-[#172B45]">Account Created</h1>
            <p className="text-sm text-[#4E6A8C] leading-relaxed">
              Welcome to VISUAL-IXE, <strong>{fullName}</strong>. Entering your Second Self…
            </p>
          </div>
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
          <h1 className="text-2xl font-bold tracking-tight text-[#172B45]">Create Your Account</h1>
          <p className="text-xs text-[#4E6A8C]">
            Initialize your digital Second Self with Orbitseize Studios.
          </p>
        </div>

        {/* Form-level Error Alert */}
        {errors.form && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-600 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errors.form}</span>
          </div>
        )}

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <label htmlFor="signup-name" className="block text-xs font-semibold text-[#172B45] mb-1.5">
              Full Name *
            </label>
            <div className="relative">
              <input
                id="signup-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Alex Vance"
                className={`w-full pl-10 pr-4 py-2.5 bg-[#F5F9FD] border rounded-lg text-sm text-[#172B45] focus:outline-none focus:bg-white transition-colors ${
                  errors.fullName ? 'border-red-400' : 'border-[rgba(23,62,112,0.12)] focus:border-[#2865AD]'
                }`}
              />
              <UserIcon className="w-4 h-4 text-[#4E6A8C] absolute left-3.5 top-3" />
            </div>
            {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="signup-email" className="block text-xs font-semibold text-[#172B45] mb-1.5">
              Email Address *
            </label>
            <div className="relative">
              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex.vance@example.com"
                className={`w-full pl-10 pr-4 py-2.5 bg-[#F5F9FD] border rounded-lg text-sm text-[#172B45] focus:outline-none focus:bg-white transition-colors ${
                  errors.email ? 'border-red-400' : 'border-[rgba(23,62,112,0.12)] focus:border-[#2865AD]'
                }`}
              />
              <Mail className="w-4 h-4 text-[#4E6A8C] absolute left-3.5 top-3" />
            </div>
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="signup-password" className="block text-xs font-semibold text-[#172B45] mb-1.5">
              Password *
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className={`w-full pl-10 pr-10 py-2.5 bg-[#F5F9FD] border rounded-lg text-sm text-[#172B45] focus:outline-none focus:bg-white transition-colors ${
                  errors.password ? 'border-red-400' : 'border-[rgba(23,62,112,0.12)] focus:border-[#2865AD]'
                }`}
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
            {errors.password ? (
              <p className="text-xs text-red-500 mt-1">{errors.password}</p>
            ) : (
              <p className="text-[11px] text-[#4E6A8C] mt-1">
                Must be at least 8 characters and include both letters and numbers.
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="signup-confirm-password" className="block text-xs font-semibold text-[#172B45] mb-1.5">
              Confirm Password *
            </label>
            <div className="relative">
              <input
                id="signup-confirm-password"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className={`w-full pl-10 pr-4 py-2.5 bg-[#F5F9FD] border rounded-lg text-sm text-[#172B45] focus:outline-none focus:bg-white transition-colors ${
                  errors.confirmPassword ? 'border-red-400' : 'border-[rgba(23,62,112,0.12)] focus:border-[#2865AD]'
                }`}
              />
              <Lock className="w-4 h-4 text-[#4E6A8C] absolute left-3.5 top-3" />
            </div>
            {errors.confirmPassword && (
              <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>
            )}
          </div>

          {/* Terms & Privacy */}
          <div className="pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#4E6A8C] leading-relaxed">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 rounded border-[rgba(23,62,112,0.12)] text-[#2865AD] focus:ring-[#2865AD]"
              />
              <span>
                I agree to the{' '}
                <Link href="/terms" className="text-[#2865AD] underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-[#2865AD] underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {errors.agreeTerms && (
              <p className="text-xs text-red-500 mt-1">{errors.agreeTerms}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] disabled:opacity-50 transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <span>Initializing Account...</span>
            ) : (
              <>
                <span>Create Second Self</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Log In Link */}
        <div className="text-center text-xs text-[#4E6A8C] pt-2 border-t border-[rgba(23,62,112,0.12)]">
          Already registered?{' '}
          <Link href="/login" className="font-semibold text-[#2865AD] hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}
