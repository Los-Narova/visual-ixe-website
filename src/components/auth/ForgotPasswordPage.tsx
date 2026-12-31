import React, { useState } from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { validateEmail } from '../../lib/auth/validation.ts';
import { Mail, ArrowRight, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

export function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const emailCheck = validateEmail(email);
    if (!emailCheck.isValid) {
      setError(emailCheck.error || 'Please provide a valid email');
      return;
    }

    setIsSubmitting(true);
    await forgotPassword(email);
    setIsSubmitting(false);
    setSubmitted(true);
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
          <h1 className="text-2xl font-bold tracking-tight text-[#172B45]">Password Recovery</h1>
          <p className="text-xs text-[#4E6A8C]">
            Provide your account email to dispatch recovery instructions.
          </p>
        </div>

        {submitted ? (
          <div className="space-y-5 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#172B45]">Instructions Dispatched</h2>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                If an account is associated with <strong>{email}</strong>, a secure password reset link has been dispatched.
              </p>
            </div>

            <div className="pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#2865AD] hover:underline"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Sign In</span>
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

            <div>
              <label htmlFor="recovery-email" className="block text-xs font-semibold text-[#172B45] mb-1.5">
                Account Email Address
              </label>
              <div className="relative">
                <input
                  id="recovery-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex.vance@example.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)] rounded-lg text-sm text-[#172B45] focus:outline-none focus:border-[#2865AD] focus:bg-white transition-colors"
                />
                <Mail className="w-4 h-4 text-[#4E6A8C] absolute left-3.5 top-3" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] disabled:opacity-50 transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>Dispatching Instructions...</span>
              ) : (
                <>
                  <span>Send Recovery Email</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <Link
                href="/login"
                className="inline-flex items-center gap-1.5 text-xs text-[#4E6A8C] hover:text-[#172B45] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Sign In</span>
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
