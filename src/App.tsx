import React from 'react';
import { RouterProvider, useRouter } from './lib/router/RouterContext.tsx';
import { AuthProvider, useAuth } from './lib/auth/AuthContext.tsx';
import { redirectAfterAuth } from './lib/platform/platformApi.ts';

// Public Layout
import { PublicHeader } from './components/layout/PublicHeader.tsx';
import { PublicFooter } from './components/layout/PublicFooter.tsx';

// Public Pages
import { HomePage } from './components/public/HomePage.tsx';
import { AboutPage } from './components/public/AboutPage.tsx';
import { SecondSelfPage } from './components/public/SecondSelfPage.tsx';
import { FeaturesPage } from './components/public/FeaturesPage.tsx';
import { ExperiencePage } from './components/public/ExperiencePage.tsx';
import { FounderPage } from './components/public/FounderPage.tsx';
import { ContactPage } from './components/public/ContactPage.tsx';
import { LegalPage } from './components/public/LegalPages.tsx';

// Auth Pages
import { LoginPage } from './components/auth/LoginPage.tsx';
import { SignupPage } from './components/auth/SignupPage.tsx';
import { ForgotPasswordPage } from './components/auth/ForgotPasswordPage.tsx';
import { ResetPasswordPage } from './components/auth/ResetPasswordPage.tsx';
import { VerifyEmailPage } from './components/auth/VerifyEmailPage.tsx';
import { LogoutPage } from './components/auth/LogoutPage.tsx';

// The application itself lives in the original VISUAL-IXE platform. The
// website's former mock /app views are no longer routed here; /app/*
// hand-offs below send signed-in users to the platform at their persisted
// onboarding stage and anonymous visitors to this site's preserved login.

function PlatformAppRedirect({ pathname }: { pathname: string }) {
  const { navigate } = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  React.useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      navigate(`/login?redirect=${encodeURIComponent(pathname)}&reason=auth_required`);
      return;
    }
    void redirectAfterAuth();
  }, [isAuthenticated, isLoading, navigate, pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-3">
        <div className="w-3 h-3 rounded-full bg-[#2865AD] animate-ping mx-auto"></div>
        <p className="text-xs font-semibold text-[#4E6A8C] tracking-wider uppercase">
          Entering your Second Self...
        </p>
      </div>
    </div>
  );
}

function AppRoutes() {
  const { pathname, navigate } = useRouter();
  const { isAuthenticated, isLoading } = useAuth();

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-3 h-3 rounded-full bg-[#2865AD] animate-ping mx-auto"></div>
          <p className="text-xs font-semibold text-[#4E6A8C] tracking-wider uppercase">
            Loading Second Self...
          </p>
        </div>
      </div>
    );
  }

  // Protected application entry for /app/*: the real Second Self lives in
  // the platform. Anonymous visitors keep this website's login experience;
  // signed-in users are handed off at their persisted onboarding stage.
  if (pathname.startsWith('/app')) {
    return <PlatformAppRedirect pathname={pathname} />;
  }

  // Authentication Flows
  if (pathname === '/login') {
    return (
      <>
        <PublicHeader />
        <LoginPage />
        <PublicFooter />
      </>
    );
  }

  if (pathname === '/signup') {
    return (
      <>
        <PublicHeader />
        <SignupPage />
        <PublicFooter />
      </>
    );
  }

  if (pathname === '/forgot-password') {
    return (
      <>
        <PublicHeader />
        <ForgotPasswordPage />
        <PublicFooter />
      </>
    );
  }

  if (pathname === '/reset-password') {
    return (
      <>
        <PublicHeader />
        <ResetPasswordPage />
        <PublicFooter />
      </>
    );
  }

  if (pathname === '/verify-email') {
    return (
      <>
        <PublicHeader />
        <VerifyEmailPage />
        <PublicFooter />
      </>
    );
  }

  if (pathname === '/logout') {
    return (
      <>
        <PublicHeader />
        <LogoutPage />
        <PublicFooter />
      </>
    );
  }

  // Public Routes
  let content = <HomePage />;

  if (pathname === '/about') {
    content = <AboutPage />;
  } else if (pathname === '/second-self') {
    content = <SecondSelfPage />;
  } else if (pathname === '/features') {
    content = <FeaturesPage />;
  } else if (pathname === '/experience') {
    content = <ExperiencePage />;
  } else if (pathname === '/founder') {
    content = <FounderPage />;
  } else if (pathname === '/contact') {
    content = <ContactPage />;
  } else if (pathname === '/privacy') {
    content = <LegalPage type="privacy" />;
  } else if (pathname === '/terms') {
    content = <LegalPage type="terms" />;
  } else if (pathname === '/cookies') {
    content = <LegalPage type="cookies" />;
  } else if (pathname !== '/') {
    // 404 Not Found Page
    content = (
      <div className="min-h-[60vh] flex items-center justify-center py-20 px-6 text-center">
        <div className="space-y-4 max-w-md">
          <div className="text-4xl font-bold text-[#2865AD] font-mono">404</div>
          <h1 className="text-2xl font-bold text-[#172B45]">Page Not Located</h1>
          <p className="text-sm text-[#4E6A8C]">
            The route you requested is not part of the VISUAL-IXE architecture.
          </p>
          <div className="pt-2">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-block px-4 py-2 text-xs font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70]"
            >
              Return to Homepage
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <PublicHeader />
      {content}
      <PublicFooter />
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </RouterProvider>
  );
}
