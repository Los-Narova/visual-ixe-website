import React from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import { ShieldCheck, Lock, FileText } from 'lucide-react';

interface LegalPageProps {
  type: 'privacy' | 'terms' | 'cookies';
}

export function LegalPage({ type }: LegalPageProps) {
  if (type === 'privacy') {
    return (
      <div className="min-h-screen py-18">
        <div className="glass-panel max-w-4xl mx-auto px-6 p-8 md:p-12 rounded-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2865AD] uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Governance & Privacy</span>
          </div>
          <h1 className="text-3xl font-bold text-[#172B45] mb-4">Privacy Policy</h1>
          <p className="text-xs text-[#4E6A8C] mb-8">Effective Date: January 1, 2026 · Orbitseize Studios</p>

          <div className="space-y-6 text-sm text-[#4E6A8C] leading-relaxed">
            <div>
              <h2 className="text-lg font-bold text-[#172B45] mb-2">1. The Second Self Privacy Mandate</h2>
              <p>
                At Orbitseize Studios, we believe that an authentic digital Second Self can only exist in an environment of absolute trust and confidentiality. Your personal thoughts, introspective journal entries, daily reviews, and memory anchors are your private property.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#172B45] mb-2">2. Information We Process</h2>
              <p>
                We only process information you explicitly provide: your account registration details (name, email), goals, thoughts, review entries, and memory anchors. We do not track cross-site browsing, collect biometric fingerprints, or monetize personal profiles.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#172B45] mb-2">3. Zero Model Exploitation</h2>
              <p>
                Your personal reflections are never used to train public commercial AI models or shared with advertising broker networks. Your cognitive context is isolated exclusively to your authenticated session.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#172B45] mb-2">4. Data Sovereignty & Portability</h2>
              <p>
                You retain complete sovereignty over your data. You may export your entire Second Self repository (goals, thoughts, memory anchors, reviews) or request account deletion at any time from your Application Settings.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'terms') {
    return (
      <div className="min-h-screen py-18">
        <div className="glass-panel max-w-4xl mx-auto px-6 p-8 md:p-12 rounded-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2865AD] uppercase tracking-wider mb-2">
            <FileText className="w-4 h-4" />
            <span>Terms of Service</span>
          </div>
          <h1 className="text-3xl font-bold text-[#172B45] mb-4">Terms of Service</h1>
          <p className="text-xs text-[#4E6A8C] mb-8">Last Updated: January 1, 2026 · Orbitseize Studios</p>

          <div className="space-y-6 text-sm text-[#4E6A8C] leading-relaxed">
            <div>
              <h2 className="text-lg font-bold text-[#172B45] mb-2">1. Agreement to Terms</h2>
              <p>
                By registering for an account or using VISUAL-IXE, you enter into a binding agreement with Orbitseize Studios. If you do not agree to these terms, you must not access the application.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#172B45] mb-2">2. Nature of the Second Self Service</h2>
              <p>
                VISUAL-IXE is a digital counterpart designed for personal introspection, goal tracking, and cognitive reflection. It does not provide clinical psychiatric therapy, medical treatment, or legal counsel.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-bold text-[#172B45] mb-2">3. User Conduct & Security</h2>
              <p>
                You are responsible for safeguarding your login credentials. You agree not to attempt reverse-engineering the authentication layers or disrupting service availability for other users.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-18">
      <div className="glass-panel max-w-4xl mx-auto px-6 p-8 md:p-12 rounded-3xl">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#2865AD] uppercase tracking-wider mb-2">
          <Lock className="w-4 h-4" />
          <span>Cookie Governance</span>
        </div>
        <h1 className="text-3xl font-bold text-[#172B45] mb-4">Cookie Policy</h1>
        <p className="text-xs text-[#4E6A8C] mb-8">Last Updated: January 1, 2026 · Orbitseize Studios</p>

        <div className="space-y-6 text-sm text-[#4E6A8C] leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-[#172B45] mb-2">1. Essential Authentication Cookies Only</h2>
            <p>
              VISUAL-IXE uses only strictly necessary session tokens to maintain your authenticated login state. We do not deploy third-party advertising cookies, cross-domain retargeting pixels, or invasive telemetry beacons.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#172B45] mb-2">2. Local Storage Usage</h2>
            <p>
              We use secure client-side storage to preserve your local application UI preferences (e.g. sidebar collapse state) and cached reflection drafts so your writing is never lost due to connection hiccups.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
