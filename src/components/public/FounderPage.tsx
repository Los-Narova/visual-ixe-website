import React from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import { Compass, Shield, Sparkles, ArrowRight } from 'lucide-react';

export function FounderPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-white/75 to-[#EAF5FF]/60 backdrop-blur-sm border-b border-[rgba(23,62,112,0.12)] py-18 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
            Orbitseize Studios
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#172B45]">
            Meet the Founder
          </h1>
          <p className="text-lg text-[#4E6A8C] max-w-2xl mx-auto leading-relaxed">
            A journey from curiosity and small experiments to building a bigger vision.
          </p>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="py-16 md:py-24 max-w-5xl mx-auto px-6 space-y-16">
        <div className="bg-white/80 rounded-2xl border border-[rgba(23,62,112,0.12)] p-6 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">

            {/* Founder Photograph */}
            <div className="md:col-span-5">
              <div className="rounded-2xl overflow-hidden bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)]">
                <img
                  src="/images/founder-arnav.webp"
                  alt="Arnav Chaudhary, known as LOS NAROVA, founder of ORBITSEIZE STUDIOS"
                  className="w-full aspect-[4/5] object-cover object-center"
                  loading="eager"
                />
                <div className="p-5 text-center">
                  <h2 className="text-xl font-bold text-[#172B45]">
                    ARNAV CHAUDHARY
                  </h2>
                  <p className="text-xs font-semibold tracking-wider text-[#2865AD] mt-1">
                    LOS NAROVA
                  </p>
                  <p className="text-xs text-[#4E6A8C] mt-2">
                    Founder · ORBITSEIZE STUDIOS
                  </p>
                </div>
              </div>
            </div>

            {/* Biography */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
                  The Person Behind the Vision
                </span>
                <h2 className="text-2xl font-bold tracking-tight text-[#172B45] mt-2">
                  Curiosity into Creation.
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#4E6A8C] leading-relaxed">
                <p>
                  I am Arnav Chaudhary, professionally known as LOS NAROVA —
                  a 14-year-old student in 8th standard with a curious mind,
                  ambitious vision and a passion for building meaningful things.
                </p>

                <p>
                  Coming from a simple, middle-class family, I believe that
                  our circumstances should never define our potential. My
                  journey into development began with learning HTML, which
                  gradually grew into experimenting with small projects and
                  building applications of my own.
                </p>

                <p>
                  Inspired by the idea of using Artificial Intelligence for
                  personal development, I started creating projects such as
                  habit trackers, life-gamification systems and other
                  self-improvement tools. Those small experiments eventually
                  led me to a much bigger vision: VISUAL-IXE, a Personal
                  Second-Self Intelligence Platform.
                </p>

                <p>
                  I am still learning, exploring and improving every day.
                  For me, this journey is about turning curiosity into
                  creation, ideas into reality and continuously becoming better.
                </p>
              </div>

              <div className="pt-5 border-t border-[rgba(23,62,112,0.12)]">
                <p className="text-xs uppercase tracking-wider text-[#2865AD] font-semibold">
                  Founder
                </p>
                <p className="text-sm font-bold text-[#172B45] mt-1">
                  LOS NAROVA
                </p>
                <p className="text-xs text-[#4E6A8C] mt-1">
                  ORBITSEIZE STUDIOS · Creator of VISUAL-IXE
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/80 p-7 rounded-xl border border-[rgba(23,62,112,0.12)]">
            <Compass className="w-6 h-6 text-[#2865AD] mb-3" />
            <h3 className="font-bold text-[#172B45] text-base mb-1">
              Uncompromising Quality
            </h3>
            <p className="text-xs text-[#4E6A8C] leading-relaxed">
              Every detail should contribute to a thoughtful, focused and
              meaningful digital experience.
            </p>
          </div>

          <div className="bg-white/80 p-7 rounded-xl border border-[rgba(23,62,112,0.12)]">
            <Shield className="w-6 h-6 text-[#2865AD] mb-3" />
            <h3 className="font-bold text-[#172B45] text-base mb-1">
              Respect for Privacy
            </h3>
            <p className="text-xs text-[#4E6A8C] leading-relaxed">
              Personal information deserves care, privacy and responsible
              handling at every stage.
            </p>
          </div>

          <div className="bg-white/80 p-7 rounded-xl border border-[rgba(23,62,112,0.12)]">
            <Sparkles className="w-6 h-6 text-[#2865AD] mb-3" />
            <h3 className="font-bold text-[#172B45] text-base mb-1">
              Continuous Evolution
            </h3>
            <p className="text-xs text-[#4E6A8C] leading-relaxed">
              Keep learning, experimenting and evolving ideas into
              meaningful technology.
            </p>
          </div>
        </div>

        {/* Personal Message */}
        <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
            A Message for You
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#172B45]">
            Make 2027 a Year Without Regrets.
          </h2>
          <p className="text-sm text-[#4E6A8C] leading-relaxed">
            May 2027 be a life-changing year for you — filled with growth,
            new possibilities and meaningful experiences. Keep learning.
            Keep building. Keep becoming.
          </p>
          <p className="text-sm font-bold text-[#172B45]">
            — LOS NAROVA
          </p>
        </div>

        {/* CTA */}
        <div className="text-center pt-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2865AD] hover:text-[#173E70]"
          >
            <span>Contact ORBITSEIZE STUDIOS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}