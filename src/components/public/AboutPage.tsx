import React from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import { ShieldCheck, Compass, Lightbulb, Users, ArrowRight } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-white/75 to-[#EAF5FF]/60 backdrop-blur-sm border-b border-[rgba(23,62,112,0.12)] py-18 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
            Orbitseize Studios
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#172B45]">
            About VISUAL-IXE
          </h1>
          <p className="text-lg text-[#4E6A8C] max-w-2xl mx-auto leading-relaxed">
            Orbitseize Studios is dedicated to building intelligent cognitive counterparts that elevate human intentionality, deep contemplation, and genuine agency.
          </p>
        </div>
      </section>

      {/* Main Philosophy Section */}
      <section className="py-16 md:py-24 max-w-5xl mx-auto px-6 space-y-16">
        {/* Mission */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <h2 className="text-2xl font-bold text-[#172B45]">Our Core Thesis</h2>
            <p className="text-sm text-[#2865AD] mt-1 font-medium">Cognitive Depth in an Age of Distraction</p>
          </div>
          <div className="md:col-span-8 space-y-4 text-base text-[#4E6A8C] leading-relaxed">
            <p>
              Contemporary digital tools are optimized for continuous engagement. Feeds, notifications, and instant alerts encourage cognitive fragmentation. As a result, individuals struggle to maintain long-term perspectives on their aspirations and core convictions.
            </p>
            <p>
              VISUAL-IXE was designed by Orbitseize Studios as an intentional counterweight. We treat computing as a calm, dignified medium for self-reflection. By unifying your goals, emerging thoughts, formative memories, and daily reviews into a single digital counterpart, VISUAL-IXE helps you cultivate clarity across years, not just minutes.
            </p>
          </div>
        </div>

        {/* Studio Principles */}
        <div>
          <h2 className="text-2xl font-bold text-[#172B45] mb-8 text-center">Studio Principles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-7 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <div className="w-10 h-10 rounded-lg bg-[#EAF5FF] text-[#2865AD] flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#172B45] mb-2">Intentionality Over Velocity</h3>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                Speed without direction is noise. We prioritize deliberate pacing, thoughtful friction, and long-term perspective over addictive dopamine loops.
              </p>
            </div>

            <div className="p-7 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <div className="w-10 h-10 rounded-lg bg-[#EAF5FF] text-[#2865AD] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#172B45] mb-2">Sanctuary of Privacy</h3>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                Your inner thoughts, vulnerabilities, and reflections belong to you alone. We do not monetize attention or train public commercial models on personal reflections.
              </p>
            </div>

            <div className="p-7 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <div className="w-10 h-10 rounded-lg bg-[#EAF5FF] text-[#2865AD] flex items-center justify-center mb-4">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#172B45] mb-2">Organic Synthesis</h3>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                Knowledge compounds. A thought jotted down during a morning walk can shed light on an executive decision made six months later.
              </p>
            </div>

            <div className="p-7 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <div className="w-10 h-10 rounded-lg bg-[#EAF5FF] text-[#2865AD] flex items-center justify-center mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#172B45] mb-2">The Second Self Relationship</h3>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                A Second Self is neither an automated servant nor a replacement for human judgment. It is an evolving counterpart designed to stimulate deeper self-inquiry.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-white/80 p-8 rounded-xl border border-[rgba(23,62,112,0.12)] text-center space-y-4">
          <h3 className="text-xl font-bold text-[#172B45]">Experience the Second Self Ecosystem</h3>
          <p className="text-sm text-[#4E6A8C] max-w-xl mx-auto">
            Ready to explore your personal thoughts, goals, and reflections in a single unified architecture?
          </p>
          <div className="pt-2">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] transition-colors"
            >
              <span>Create Your Account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
