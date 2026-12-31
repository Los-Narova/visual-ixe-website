import React, { useState, useEffect } from 'react';
import { Link, useRouter } from '../../lib/router/RouterContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { PLATFORM_URL, redirectAfterAuth, resendVerification as apiResendVerification } from '../../lib/platform/platformApi.ts';
import { CheckCircle2, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';

export function VerifyEmailPage() {
  const { verifyEmail, user } = useAuth();
  const { search } = useRouter();

  const searchParams = new URLSearchParams(search);
  const tokenParam = searchParams.get('token') || '';

  const [token, setToken] = useState(tokenParam);
  const [status, setStatus] = useState<'idle' | 'verifying' | 'success' | 'invalid' | 'expired'>('idle');
  const [resendSuccess, setResendSuccess] = useState(false);
  const [resendError, setResendError] = useState<string | null>(null);

  useEffect(() => {
    if (tokenParam) {
      handleVerify(tokenParam);
    }
  }, [tokenParam]);

  const handleVerify = async (tok: string) => {
    if (!tok || tok.trim().length < 5) {
      setStatus('invalid');
      return;
    }
    if (tok === 'expired') {
      setStatus('expired');
      return;
    }

    setStatus('verifying');
    const result = await verifyEmail(tok);
    if (result.success) {
      setStatus('success');
    } else {
      setStatus('invalid');
    }
  };

  const handleResend = async () => {
    setResendError(null);
    try {
      await apiResendVerification();
      setResendSuccess(true);
      setTimeout(() => setResendSuccess(false), 4000);
    } catch {
      setResendSuccess(false);
      setResendError('Please sign in first to request a new verification link.');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-md glass-panel rounded-3xl p-8 md:p-10 text-center space-y-6">
        <Link href="/" className="inline-flex items-center gap-2 text-lg font-bold text-[#172B45]">
          <img src="/images/orbitseize-icon-144.png" alt="" width="28" height="28" className="h-7 w-7 rounded-full object-cover ring-1 ring-white/70 shadow-[0_3px_10px_rgba(23,62,112,0.25)]" />
          VISUAL-IXE
        </Link>

        {status === 'verifying' && (
          <div className="space-y-4 py-6">
            <RefreshCw className="w-8 h-8 text-[#2865AD] animate-spin mx-auto" />
            <h1 className="text-xl font-bold text-[#172B45]">Verifying Email Address</h1>
            <p className="text-xs text-[#4E6A8C]">Validating security token with Orbitseize credentials layer...</p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-5">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-[#172B45]">Email Verified</h1>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                Your email address has been confirmed. Your Second Self account is now fully verified.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={`${PLATFORM_URL}/app`}
                onClick={(e) => {
                  e.preventDefault();
                  void redirectAfterAuth();
                }}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] transition-colors flex items-center justify-center gap-2"
              >
                <span>Enter VISUAL-IXE</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {(status === 'invalid' || status === 'expired') && (
          <div className="space-y-5">
            <div className="w-14 h-14 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-[#172B45]">
                {status === 'expired' ? 'Token Expired' : 'Invalid Verification Token'}
              </h1>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                {status === 'expired'
                  ? 'This verification link has exceeded its expiration window. Please request a new token.'
                  : 'The token provided does not match our records or is malformed.'}
              </p>
            </div>

            {resendError && (
              <div className="p-3 bg-amber-50 border border-amber-200 text-xs text-amber-800 rounded-lg">
                {resendError}
              </div>
            )}
            {resendSuccess ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-700 rounded-lg">
                A fresh verification link has been dispatched to your email.
              </div>
            ) : (
              <button
                type="button"
                onClick={() => void handleResend()}
                className="w-full py-2.5 px-4 text-xs font-semibold text-[#2865AD] bg-[#EAF5FF] rounded-lg hover:bg-[#D8ECFF] transition-colors"
              >
                Resend Verification Token
              </button>
            )}

            <div className="pt-2 border-t border-[rgba(23,62,112,0.12)]">
              <Link href="/login" className="text-xs text-[#4E6A8C] hover:text-[#172B45]">
                Return to Sign In
              </Link>
            </div>
          </div>
        )}

        {status === 'idle' && (
          <div className="space-y-4 text-left">
            <h1 className="text-xl font-bold text-[#172B45] text-center">Enter Verification Token</h1>
            <p className="text-xs text-[#4E6A8C] text-center">
              Please enter the verification token received in your confirmation email.
            </p>
            <div>
              <label htmlFor="verify-token-input" className="block text-xs font-semibold text-[#172B45] mb-1.5">
                Verification Token
              </label>
              <input
                id="verify-token-input"
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="tok_verify_..."
                className="w-full px-4 py-2.5 bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)] rounded-lg text-sm text-[#172B45] focus:outline-none focus:border-[#2865AD] font-mono text-xs"
              />
            </div>
            <button
              type="button"
              onClick={() => handleVerify(token)}
              disabled={!token.trim()}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] disabled:opacity-50 transition-colors"
            >
              Verify Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
