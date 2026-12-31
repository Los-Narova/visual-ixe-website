import React from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import { Fingerprint, History, MessageSquareText, Flag, Compass, ArrowRight } from 'lucide-react';

export function SecondSelfPage() {
  const elements = [
    {
      name: 'Identity',
      icon: Fingerprint,
      subtitle: 'The Invariant Anchor',
      description:
        'Your intrinsic values, psychological temperaments, communication inclinations, and non-negotiable boundaries. Identity provides the steady compass against which decisions are evaluated.',
      inApplication:
        'Stored within your Profile and Memory modules. The Second Self references your identity anchors to provide grounded perspectives rather than generic advice.',
    },
    {
      name: 'Experiences',
      icon: History,
      subtitle: 'Formative Milestones & Lessons',
      description:
        'The turning points, triumphs, failures, and realizations that shaped who you are today. Past experiences contain the empirical wisdom of your life.',
      inApplication:
        'Curated in the Memory bank and Journeys modules. The system recalls past lessons when you face similar dilemmas.',
    },
    {
      name: 'Thoughts',
      icon: MessageSquareText,
      subtitle: 'The Real-Time Cognitive Stream',
      description:
        'Spontaneous ideas, fleeting reflections, intellectual inquiries, and internal tensions. Capturing thoughts gives shape to subconscious reasoning.',
      inApplication:
        'Managed in the Thoughts and Ideas modules. You can cluster, tag, and explore semantic connections across your reflections.',
    },
    {
      name: 'Goals',
      icon: Flag,
      subtitle: 'Intentional Trajectory',
      description:
        'The concrete ambitions you actively choose to pursue across creative, professional, and personal dimensions. Goals represent deliberate action.',
      inApplication:
        'Tracked in Goals and Planner modules. Milestones break daunting visions into tangible daily and weekly focus blocks.',
    },
    {
      name: 'Personal Context',
      icon: Compass,
      subtitle: 'The Living Environment',
      description:
        'Your current energy levels, active relationships, seasonal priorities, and mental bandwidth. Real progress happens in rhythm with reality, not against it.',
      inApplication:
        'Captured daily through the Daily Reviewer. Calibrates recommendations based on whether your cognitive energy is depleted or primed.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-white/75 to-[#EAF5FF]/60 backdrop-blur-sm border-b border-[rgba(23,62,112,0.12)] py-18 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
            Core Paradigm
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#172B45]">
            The Second Self Concept
          </h1>
          <p className="text-lg text-[#4E6A8C] max-w-2xl mx-auto leading-relaxed">
            An evolving digital counterpart that grows alongside you, reflecting your mind with fidelity and helping you navigate life with intentionality.
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-16 md:py-24 max-w-5xl mx-auto px-6 space-y-16">
        <div className="bg-white/80 p-8 md:p-12 rounded-2xl border border-[rgba(23,62,112,0.12)] space-y-6">
          <h2 className="text-2xl font-bold text-[#172B45]">What is a Second Self?</h2>
          <div className="space-y-4 text-base text-[#4E6A8C] leading-relaxed">
            <p>
              In psychology and classical philosophy, the concept of the "alter ego" or inner mirror has existed for millennia. It is the capacity of the human mind to step back, observe its own thoughts, and evaluate whether one’s actions align with one’s values.
            </p>
            <p>
              VISUAL-IXE transforms this ancient introspective faculty into an interactive digital reality. It is not an external chatbot trained on stranger’s opinions. It is a structured, private counterpart synthesized from your personal context.
            </p>
            <p>
              When you interact with VISUAL-IXE, you are not asking an automated search engine for answers. You are engaging in an intelligent dialogue with an externalized model of your own aspirations, memory anchors, and convictions.
            </p>
          </div>
        </div>

        {/* The 5 Pillars in Detail */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-[#172B45]">The Five Foundational Pillars</h2>
            <p className="text-sm text-[#4E6A8C] mt-1">
              How the Second Self synthesizes your life into a coherent cognitive model.
            </p>
          </div>

          <div className="space-y-6">
            {elements.map((el, i) => {
              const Icon = el.icon;
              return (
                <div
                  key={el.name}
                  className="bg-white/80 p-8 rounded-xl border border-[rgba(23,62,112,0.12)] grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
                >
                  <div className="md:col-span-4 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#EAF5FF] text-[#2865AD] flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-[#4E6A8C]">0{i + 1}</span>
                      <h3 className="text-lg font-bold text-[#172B45]">{el.name}</h3>
                      <p className="text-xs text-[#2865AD] font-medium">{el.subtitle}</p>
                    </div>
                  </div>
                  <div className="md:col-span-8 space-y-3">
                    <p className="text-sm text-[#172B45] leading-relaxed">{el.description}</p>
                    <div className="p-3.5 bg-[#F5F9FD] rounded-lg border border-[rgba(23,62,112,0.12)] text-xs text-[#4E6A8C]">
                      <strong className="text-[#172B45]">Role in Application:</strong> {el.inApplication}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#173E70] via-[#1D4E86] to-[#2865AD] p-10 rounded-3xl text-white text-center space-y-5 shadow-[0_20px_50px_rgba(23,62,112,0.28)]">
          <div aria-hidden="true" className="absolute -top-24 right-[10%] h-56 w-56 rounded-full bg-white/10 blur-3xl" />
          <h3 className="relative text-2xl font-bold">Discover Your Second Self</h3>
          <p className="relative text-sm text-[#D8ECFF] max-w-xl mx-auto">
            Experience what happens when technology serves your authentic self-understanding.
          </p>
          <div className="relative pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/signup"
              className="px-6 py-3 text-sm font-semibold text-[#173E70] bg-white/90 backdrop-blur-sm rounded-lg hover:bg-[#EAF5FF] transition-colors shadow-[0_10px_28px_rgba(10,30,60,0.35)]"
            >
              Get Started
            </Link>
            <Link
              href="/app/dashboard"
              className="px-6 py-3 text-sm font-semibold text-white border border-white/35 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/15 transition-colors flex items-center gap-2"
            >
              <span>Preview Application</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
