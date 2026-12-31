import React, { useEffect, useRef } from 'react';
import { useRouter } from '../../lib/router/RouterContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { CheckCircle2 } from 'lucide-react';

export function LogoutPage() {
  const { logout } = useAuth();
  const { navigate } = useRouter();
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    let cancelled = false;
    void (async () => {
      await logout();
      if (!cancelled) {
        navigate('/login?logged_out=1');
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [logout, navigate]);

  return (
    <div className="min-h-[calc(100vh-4.5rem)] flex items-center justify-center py-12 px-6">
      <div className="w-full max-w-sm glass-panel rounded-3xl p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#EAF5FF] text-[#2865AD] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-[#172B45]">Securely Signed Out</h1>
        <p className="text-xs text-[#4E6A8C]">
          Your Second Self session has ended. Redirecting to sign in...
        </p>
      </div>
    </div>
  );
}
