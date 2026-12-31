import React, { useState } from 'react';
import { Link, useRouter } from '../../lib/router/RouterContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { Menu, X, ArrowRight, User as UserIcon } from 'lucide-react';
import { PLATFORM_URL, redirectAfterAuth } from '../../lib/platform/platformApi.ts';

export function PublicHeader() {
  const { pathname } = useRouter();
  const { isAuthenticated, user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Second Self', href: '/second-self' },
    { label: 'Features', href: '/features' },
    { label: 'Experience', href: '/experience' },
    { label: 'Founder', href: '/founder' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="glass-nav sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between gap-8">
        {/* Zone 1: ORBITSEIZE STUDIOS brand — compact O eclipse emblem + studio name */}
        <Link
          href="/"
          className="group whitespace-nowrap shrink-0 flex items-center gap-2.5"
          aria-label="ORBITSEIZE STUDIOS — home"
        >
          <img
            src="/images/orbitseize-icon-144.png"
            alt=""
            width="36"
            height="36"
            className="h-9 w-9 rounded-full object-cover ring-1 ring-white/70 shadow-[0_4px_14px_rgba(23,62,112,0.25)] transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-sm sm:text-base font-bold tracking-[0.14em] text-[#172B45] transition-colors group-hover:text-[#2865AD]">
            ORBITSEIZE <span className="text-[#2865AD]">STUDIOS</span>
          </span>
        </Link>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4E6A8C]" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 whitespace-nowrap transition-colors duration-200 hover:text-[#172B45] ${
                  isActive ? 'text-[#2865AD] font-semibold' : ''
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[#2865AD] to-[#173E70]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action / Authentication State */}
        <div className="hidden sm:flex items-center gap-4 shrink-0">
          {isAuthenticated ? (
            <a
              href={`${PLATFORM_URL}/app`}
              onClick={(e) => {
                e.preventDefault();
                void redirectAfterAuth();
              }}
              className="btn-primary-glass inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-lg transition-all duration-200 whitespace-nowrap"
            >
              <UserIcon className="w-4 h-4" />
              <span>Enter Second Self</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="px-3.5 py-2 text-sm font-medium text-[#172B45] hover:text-[#2865AD] transition-colors whitespace-nowrap"
              >
                Sign In
              </Link>
              <Link
                href="/signup"
                className="btn-primary-glass px-4 py-2 text-sm font-semibold text-white rounded-lg transition-all duration-200 whitespace-nowrap"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu trigger button */}
        <div className="lg:hidden flex items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#172B45] hover:bg-[#EAF5FF] rounded-lg transition-colors"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/85 backdrop-blur-xl border-b border-[rgba(23,62,112,0.12)] shadow-[0_18px_40px_rgba(23,62,112,0.12)] px-6 py-4 space-y-3">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`relative py-2 pl-3 text-sm font-medium transition-colors ${
                  pathname === link.href ? 'text-[#2865AD] font-semibold' : 'text-[#4E6A8C]'
                }`}
              >
                {pathname === link.href && (
                  <span aria-hidden="true" className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-full bg-[#2865AD]" />
                )}
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="pt-3 border-t border-[rgba(23,62,112,0.12)] flex flex-col gap-2">
            {isAuthenticated ? (
              <a
                href={`${PLATFORM_URL}/app`}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  void redirectAfterAuth();
                }}
                className="btn-primary-glass w-full text-center py-2.5 px-4 text-sm font-semibold text-white rounded-lg"
              >
                Enter Second Self
              </a>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 text-sm font-medium text-[#172B45] bg-white/70 backdrop-blur-sm border border-[rgba(23,62,112,0.12)] rounded-lg"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary-glass w-full text-center py-2 text-sm font-semibold text-white rounded-lg"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
