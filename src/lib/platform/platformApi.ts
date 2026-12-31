/**
 * VISUAL-IXE platform API client (main website -> original platform).
 *
 * The platform (FastAPI) is the single authority for accounts and sessions:
 * this client never stores credentials or user records locally. The session
 * lives in the platform's HttpOnly `orbitseize_session` cookie, sent with
 * `credentials: "include"` plus the CSRF marker header the platform requires
 * for cookie-authenticated mutations.
 *
 * Deployment note: the cookie is SameSite=Lax, so website, platform and API
 * must be same-site (e.g. all on `localhost` with different ports in dev, or
 * subdomains of one registrable domain in production).
 */

const localHostname =
  typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? window.location.hostname
    : 'localhost';

function localServiceUrl(configuredUrl: string | undefined, port: number): string {
  const serviceUrl = new URL(configuredUrl || `http://${localHostname}:${port}`);
  if (
    (serviceUrl.hostname === 'localhost' || serviceUrl.hostname === '127.0.0.1') &&
    (localHostname === 'localhost' || localHostname === '127.0.0.1')
  ) {
    serviceUrl.hostname = localHostname;
  }
  return serviceUrl.toString().replace(/\/$/, '');
}

export const API_URL = localServiceUrl(import.meta.env.VITE_API_URL, 8000);
export const PLATFORM_URL = localServiceUrl(import.meta.env.VITE_PLATFORM_URL, 3000);

export interface PlatformUser {
  id: string;
  username: string;
  email: string;
  display_name: string;
  role: 'user' | 'founder';
  email_verified: boolean;
  created_at: string;
}

export interface OnboardingStatus {
  stage: 'registered' | 'welcomed' | 'personal_info_completed' | 'completed';
  display_name: string;
  next_path: string;
  personal_entry_status: string;
  initialized: boolean;
  grandfathered: boolean;
}

export class PlatformApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'PlatformApiError';
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
        ...(options.headers as Record<string, string> | undefined),
      },
    });
  } catch {
    throw new PlatformApiError(0, 'Unable to reach VISUAL-IXE. Please check your connection and try again.');
  }
  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.detail) detail = typeof body.detail === 'string' ? body.detail : JSON.stringify(body.detail);
    } catch {
      // keep default detail
    }
    throw new PlatformApiError(res.status, detail);
  }
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

/** Same derivation the platform signup uses: sanitized email local-part. */
export function deriveUsername(email: string, fallbackName = ''): string {
  const base = (email.trim().split('@')[0] || fallbackName.trim()).replace(/[^a-zA-Z0-9_.-]/g, '_').slice(0, 40);
  return base.length >= 3 ? base : `${base}___`.slice(0, 3);
}

export function register(payload: { username: string; email: string; display_name: string; password: string }) {
  return request<{ user: PlatformUser; expires_at: string }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function login(payload: { username_or_email: string; password: string }) {
  return request<{ user: PlatformUser; expires_at: string }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function me() {
  return request<PlatformUser>('/api/auth/me');
}

export function logout() {
  return request<{ status: string }>('/api/auth/logout', { method: 'POST' });
}

export function forgotPassword(email: string) {
  return request<{ status: string; message: string }>('/api/auth/forgot-password', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });
}

export function resetPassword(token: string, newPassword: string) {
  return request<{ status: string; message: string }>('/api/auth/reset-password', {
    method: 'POST',
    body: JSON.stringify({ token, new_password: newPassword }),
  });
}

export function verifyEmail(token: string) {
  return request<{ status: string; message: string }>('/api/auth/verify-email', {
    method: 'POST',
    body: JSON.stringify({ token }),
  });
}

export function resendVerification() {
  return request<{ status: string; message: string }>('/api/auth/resend-verification', { method: 'POST' });
}

export function getOnboardingStatus() {
  return request<OnboardingStatus>('/api/auth/onboarding-status');
}

export function updateSecondSelfDisplayName(displayName: string) {
  return request<unknown>('/api/second-self/profile', {
    method: 'PUT',
    body: JSON.stringify({ display_name: displayName }),
  });
}

/**
 * The platform route a signed-in user must continue on. An explicit target
 * is honoured only when it is a real platform route; otherwise the
 * server-persisted onboarding stage decides (new user -> /welcome,
 * incomplete -> resume stage, completed -> /app).
 */
const PLATFORM_ROUTES = ['/welcome', '/personal-information', '/app/personal-entry', '/app'];

export async function resolvePostAuthPath(explicitTarget?: string | null): Promise<string> {
  try {
    const status = await getOnboardingStatus();
    // Incomplete onboarding always resumes from the server-persisted stage —
    // never let a generic target like /app skip ahead and bounce back.
    if (status.stage !== 'completed') {
      return status.next_path || '/welcome';
    }
    if (explicitTarget && PLATFORM_ROUTES.includes(explicitTarget)) {
      return explicitTarget;
    }
    return status.next_path || '/app';
  } catch {
    return explicitTarget && PLATFORM_ROUTES.includes(explicitTarget) ? explicitTarget : '/app';
  }
}

/** Full-page handoff to the platform (cross-origin: SPA navigation cannot apply). */
export function redirectToPlatform(path: string) {
  window.location.href = `${PLATFORM_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export async function redirectAfterAuth(explicitTarget?: string | null) {
  redirectToPlatform(await resolvePostAuthPath(explicitTarget));
}
