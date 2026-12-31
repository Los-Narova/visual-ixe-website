import React from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';

export function PublicFooter() {
  return (
    <footer className="relative bg-white/60 backdrop-blur-xl border-t border-white/65 shadow-[0_-12px_40px_rgba(23,62,112,0.08),inset_0_1px_0_rgba(255,255,255,0.9)] text-[#172B45]">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="text-lg font-bold tracking-tight text-[#172B45] flex items-center gap-2.5 w-fit">
              <img
                src="/images/orbitseize-icon-144.png"
                alt=""
                width="32"
                height="32"
                className="h-8 w-8 rounded-full object-cover ring-1 ring-white/70 shadow-[0_4px_12px_rgba(23,62,112,0.22)]"
              />
              VISUAL-IXE
            </Link>
            <p className="text-sm text-[#4E6A8C] leading-relaxed">
              An evolving digital Second Self developed by Orbitseize Studios. Designed to understand your identity, thoughts, experiences, interests, and ambitions.
            </p>
            <p className="text-xs text-[#4E6A8C]">
              Orbitseize Studios · Digital Counterparts & Agency
            </p>
          </div>

          {/* Navigation Col */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#172B45] mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-[#4E6A8C]">
              <li>
                <Link href="/" className="hover:text-[#2865AD] transition-colors">
                  Homepage
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#2865AD] transition-colors">
                  About Orbitseize
                </Link>
              </li>
              <li>
                <Link href="/second-self" className="hover:text-[#2865AD] transition-colors">
                  The Second Self Concept
                </Link>
              </li>
              <li>
                <Link href="/features" className="hover:text-[#2865AD] transition-colors">
                  Capabilities & Modules
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-[#2865AD] transition-colors">
                  Product Experience
                </Link>
              </li>
              <li>
                <Link href="/founder" className="hover:text-[#2865AD] transition-colors">
                  Founder
                </Link>
              </li>
            </ul>
          </div>

          {/* Application Environment Col */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#172B45] mb-4">
              Application
            </h4>
            <ul className="space-y-2.5 text-sm text-[#4E6A8C]">
              <li>
                <Link href="/app/dashboard" className="hover:text-[#2865AD] transition-colors">
                  Second Self Dashboard
                </Link>
              </li>
              <li>
                <Link href="/app/intelligence" className="hover:text-[#2865AD] transition-colors">
                  Personal Intelligence
                </Link>
              </li>
              <li>
                <Link href="/app/goals" className="hover:text-[#2865AD] transition-colors">
                  Goals & Progression
                </Link>
              </li>
              <li>
                <Link href="/app/ideas" className="hover:text-[#2865AD] transition-colors">
                  Ideas Incubator
                </Link>
              </li>
              <li>
                <Link href="/app/thoughts" className="hover:text-[#2865AD] transition-colors">
                  Thoughts & Views
                </Link>
              </li>
              <li>
                <Link href="/app/reviewer" className="hover:text-[#2865AD] transition-colors">
                  Daily Reviewer
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal and Contact Col */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#172B45] mb-4">
              Governance & Inquiries
            </h4>
            <ul className="space-y-2.5 text-sm text-[#4E6A8C]">
              <li>
                <Link href="/contact" className="hover:text-[#2865AD] transition-colors">
                  Contact & Inquiries
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#2865AD] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#2865AD] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-[#2865AD] transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li className="pt-2 text-xs text-[#4E6A8C]">
                Inquiries: inquiry@orbitseize.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[rgba(23,62,112,0.12)] flex flex-col sm:flex-row items-center justify-between text-xs text-[#4E6A8C] gap-4">
          <p>© {new Date().getFullYear()} Orbitseize Studios. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#172B45] transition-colors">
              Privacy
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms" className="hover:text-[#172B45] transition-colors">
              Terms
            </Link>
            <span aria-hidden="true">·</span>
            <Link href="/cookies" className="hover:text-[#172B45] transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
