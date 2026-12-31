import React, { useState } from 'react';
import { Link, useRouter } from '../../lib/router/RouterContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import {
  LayoutDashboard,
  Brain,
  Target,
  Sparkles,
  Layers,
  Calendar,
  CheckCircle2,
  Bookmark,
  Compass,
  User,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
  activeModule: string;
}

export function AppLayout({ children, activeModule }: AppLayoutProps) {
  const { user } = useAuth();
  const { pathname } = useRouter();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const navigationItems = [
    { label: 'Second Self', href: '/app/dashboard', icon: LayoutDashboard, id: 'dashboard' },
    { label: 'Intelligence', href: '/app/intelligence', icon: Brain, id: 'intelligence' },
    { label: 'Goals', href: '/app/goals', icon: Target, id: 'goals' },
    { label: 'Ideas', href: '/app/ideas', icon: Sparkles, id: 'ideas' },
    { label: 'Thoughts & Views', href: '/app/thoughts', icon: Layers, id: 'thoughts' },
    { label: 'Planner', href: '/app/planner', icon: Calendar, id: 'planner' },
    { label: 'Daily Reviewer', href: '/app/reviewer', icon: CheckCircle2, id: 'reviewer' },
    { label: 'Personal Memory', href: '/app/memory', icon: Bookmark, id: 'memory' },
    { label: 'Journeys', href: '/app/journeys', icon: Compass, id: 'journeys' },
    { label: 'Profile', href: '/app/profile', icon: User, id: 'profile' },
    { label: 'Settings', href: '/app/settings', icon: Settings, id: 'settings' },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC] flex flex-col md:flex-row text-[#14243A]">
      {/* Desktop Sidebar (260px wide, premium white design) */}
      <aside className="hidden md:flex w-64 bg-white border-r border-[#E5EAF0] flex-col shrink-0 sticky top-0 h-screen overflow-y-auto">
        {/* Brand Area */}
        <div className="p-6 border-b border-[#E5EAF0] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2457A7] inline-block"></span>
            <span className="text-base font-bold tracking-tight text-[#14243A]">VISUAL-IXE</span>
          </Link>
          <span className="text-[10px] font-semibold text-[#2457A7] bg-[#EAF3FF] px-1.5 py-0.5 rounded">
            APP
          </span>
        </div>

        {/* User Mini Card */}
        <div className="p-4 border-b border-[#E5EAF0] bg-[#F7F9FC]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#2457A7] text-white flex items-center justify-center font-bold text-xs shrink-0">
              {user?.fullName ? user.fullName.charAt(0) : 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-[#14243A] truncate">{user?.fullName || 'User'}</div>
              <div className="text-[11px] text-[#64748B] truncate">{user?.email || 'Authenticated'}</div>
            </div>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-3 space-y-1">
          <div className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
            Second Self Modules
          </div>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || (item.id === 'dashboard' && pathname === '/app');
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#EAF3FF] text-[#2457A7] font-semibold'
                    : 'text-[#64748B] hover:text-[#14243A] hover:bg-[#F7F9FC]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#2457A7]' : 'text-[#64748B]'}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-t border-[#E5EAF0] space-y-1">
          <Link
            href="/"
            className="flex items-center justify-between px-3 py-2 text-xs text-[#64748B] hover:text-[#14243A] hover:bg-[#F7F9FC] rounded-lg transition-colors"
          >
            <span>Public Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/logout"
            className="flex items-center gap-3 px-3 py-2 text-xs text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </Link>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden bg-white border-b border-[#E5EAF0] px-4 py-3 flex items-center justify-between sticky top-0 z-30">
        <Link href="/" className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2457A7]"></span>
          <span className="font-bold text-sm text-[#14243A]">VISUAL-IXE</span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
            className="p-2 text-[#14243A] hover:bg-[#F7F9FC] rounded-lg"
            aria-label="Toggle navigation drawer"
          >
            {mobileDrawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileDrawerOpen && (
        <div className="md:hidden bg-white border-b border-[#E5EAF0] p-4 space-y-2 z-20">
          <div className="p-3 bg-[#F7F9FC] rounded-lg mb-3">
            <div className="text-xs font-bold text-[#14243A]">{user?.fullName || 'User'}</div>
            <div className="text-[11px] text-[#64748B]">{user?.email || 'Authenticated'}</div>
          </div>
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileDrawerOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 text-xs font-medium rounded-lg ${
                  isActive ? 'bg-[#EAF3FF] text-[#2457A7] font-semibold' : 'text-[#64748B]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#E5EAF0] flex justify-between items-center text-xs">
            <Link href="/" onClick={() => setMobileDrawerOpen(false)} className="text-[#64748B]">
              Public Website
            </Link>
            <Link href="/logout" onClick={() => setMobileDrawerOpen(false)} className="text-red-600 font-semibold">
              Sign Out
            </Link>
          </div>
        </div>
      )}

      {/* Main Application Viewport */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {/* Top Breadcrumb & Status Bar */}
        <div className="bg-white border-b border-[#E5EAF0] px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span className="font-semibold text-[#14243A]">Second Self</span>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="capitalize text-[#2457A7] font-medium">{activeModule}</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="hidden sm:inline text-[#64748B]">
              Identity Resonating · <strong className="text-[#14243A]">Alex Vance</strong>
            </span>
            <Link
              href="/app/profile"
              className="w-7 h-7 rounded-full bg-[#EAF3FF] text-[#2457A7] border border-[#2457A7]/30 flex items-center justify-center font-bold text-xs"
              title="Profile Settings"
            >
              {user?.fullName ? user.fullName.charAt(0) : 'U'}
            </Link>
          </div>
        </div>

        {/* Child Module Content */}
        <div className="p-6 md:p-8 max-w-7xl mx-auto">{children}</div>
      </main>
    </div>
  );
}
