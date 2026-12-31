import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, AuthState } from '../../types/index.ts';
import {
  PlatformApiError,
  PlatformUser,
  deriveUsername,
  forgotPassword as apiForgotPassword,
  login as apiLogin,
  logout as apiLogout,
  me as apiMe,
  register as apiRegister,
  resetPassword as apiResetPassword,
  updateSecondSelfDisplayName,
  verifyEmail as apiVerifyEmail,
} from '../platform/platformApi.ts';

interface AuthContextType extends AuthState {
  login: (email: string, password: string, remember?: boolean) => Promise<{ success: boolean; error?: string }>;
  signup: (fullName: string, email: string, password: string) => Promise<{ success: boolean; error?: string; token?: string }>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<{ success: boolean; message: string }>;
  resetPassword: (token: string, newPassword: string) => Promise<{ success: boolean; error?: string }>;
  verifyEmail: (token: string) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => ({ success: false }),
  signup: async () => ({ success: false }),
  logout: async () => {},
  forgotPassword: async () => ({ success: false, message: '' }),
  resetPassword: async () => ({ success: false }),
  verifyEmail: async () => ({ success: false }),
  updateProfile: () => {},
});

/**
 * The platform is the only account authority. This context mirrors the
 * session the platform established via its HttpOnly cookie: on boot it asks
 * the platform who is signed in (`GET /api/auth/me`, 401 = anonymous). No
 * credentials, passwords, or user records are stored in browser storage.
 */
function toWebsiteUser(platformUser: PlatformUser): User {
  return {
    id: platformUser.id,
    fullName: platformUser.display_name,
    email: platformUser.email,
    username: platformUser.username,
    role: platformUser.role,
    avatarUrl: '',
    emailVerified: platformUser.email_verified,
    createdAt: platformUser.created_at,
  };
}

function errorMessage(err: unknown, fallback: string): string {
  if (err instanceof PlatformApiError) return err.message;
  if (err instanceof Error) return err.message;
  return fallback;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const platformUser = await apiMe();
        if (!cancelled) setUser(toWebsiteUser(platformUser));
      } catch {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // The platform cookie session lifetime is server-managed; the website's
  // former "remember me" choice no longer changes client storage (none is used).
  const login = async (
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const result = await apiLogin({ username_or_email: email.trim(), password });
      setUser(toWebsiteUser(result.user));
      return { success: true };
    } catch (err) {
      return { success: false, error: errorMessage(err, 'Invalid email or password') };
    }
  };

  const signup = async (
    fullName: string,
    email: string,
    password: string
  ): Promise<{ success: boolean; error?: string; token?: string }> => {
    try {
      const cleanEmail = email.trim().toLowerCase();
      const result = await apiRegister({
        username: deriveUsername(cleanEmail, fullName),
        email: cleanEmail,
        display_name: fullName.trim(),
        password,
      });
      setUser(toWebsiteUser(result.user));
      return { success: true };
    } catch (err) {
      return { success: false, error: errorMessage(err, 'Registration failed. Please try again.') };
    }
  };

  const logout = async () => {
    try {
      await apiLogout();
    } catch {
      // Session may already be expired/revoked; clear client state either way.
    } finally {
      setUser(null);
    }
  };

  const forgotPassword = async (email: string): Promise<{ success: boolean; message: string }> => {
    try {
      const result = await apiForgotPassword(email.trim().toLowerCase());
      return { success: true, message: result.message };
    } catch (err) {
      // The platform answers generically for every address; surface the same
      // anti-enumeration message even if the request itself failed.
      return {
        success: false,
        message:
          err instanceof PlatformApiError
            ? err.message
            : 'If an account exists with this email, recovery instructions have been dispatched.',
      };
    }
  };

  const resetPassword = async (token: string, newPassword: string): Promise<{ success: boolean; error?: string }> => {
    try {
      await apiResetPassword(token.trim(), newPassword);
      return { success: true };
    } catch (err) {
      return { success: false, error: errorMessage(err, 'Invalid or expired password reset token') };
    }
  };

  const verifyEmail = async (token: string): Promise<{ success: boolean; error?: string }> => {
    try {
      await apiVerifyEmail(token.trim());
      setUser((prev) => (prev ? { ...prev, emailVerified: true } : prev));
      return { success: true };
    } catch (err) {
      return { success: false, error: errorMessage(err, 'Invalid or expired email verification token') };
    }
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!user) return;
    const nextName = updates.fullName?.trim();
    setUser({ ...user, ...updates, fullName: nextName || user.fullName });
    if (nextName && nextName !== user.fullName) {
      void updateSecondSelfDisplayName(nextName).catch(() => {});
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        forgotPassword,
        resetPassword,
        verifyEmail,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
