import React from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import {
  Brain,
  Target,
  Sparkles,
  Layers,
  CheckCircle2,
  Calendar,
  Bookmark,
  Compass,
  ArrowRight,
} from 'lucide-react';

export function FeaturesPage() {
  const features = [
    {
      id: 'intelligence',
      name: 'Personal Intelligence',
      badge: 'Dialogue Engine',
      icon: Brain,
      headline: 'A Context-Aware Reflection Engine',
      description:
        'Engage in dialogue with a counterpart that knows your long-term ambitions and core convictions. Test strategic dilemmas, seek fresh perspectives, and audit cognitive biases using your own historical reflections.',
      capabilities: [
        'Contextual grounding against active goals and life chapters',
        'Multi-turn introspective dialogues without memory decay',
        'Bias auditing and gentle challenge to dogmatic assumptions',
        'Private sandbox with end-to-end data isolation',
      ],
      route: '/app/intelligence',
    },
    {
      id: 'goals',
      name: 'Goals & Milestones',
      badge: 'Trajectory',
      icon: Target,
      headline: 'Purposeful Milestones over Vanity Metrics',
      description:
        'Transform abstract aspirations into structured, trackable arcs. Every goal is categorized by life area and supported by granular, tangible milestones.',
      capabilities: [
        'Milestone-driven progress calculation',
        'Contextual alignment with personal convictions',
        'Status tracking (Active, Completed, Paused)',
        'Zero gamification gimmicks—pure structural clarity',
      ],
      route: '/app/goals',
    },
    {
      id: 'ideas',
      name: 'Ideas Incubator',
      badge: 'Spark & Cultivate',
      icon: Sparkles,
      headline: 'Capture, Nurture, and Crystallize Concepts',
      description:
        'A dedicated incubation space for embryonic thoughts. Categorize ideas by readiness from raw sparks to crystallized frameworks ready for execution.',
      capabilities: [
        'Maturity states (Raw, Exploring, Crystallized, Integrated)',
        'Direct linking between nascent ideas and active goals',
        'Tag-based semantic cross-referencing',
        'Rapid capture interface for spontaneous breakthroughs',
      ],
      route: '/app/ideas',
    },
    {
      id: 'thoughts',
      name: 'Thoughts & Views',
      badge: 'Contemplation',
      icon: Layers,
      headline: 'Long-Form Intellectual & Philosophical Journaling',
      description:
        'Organize deep reflections, philosophical inquiries, and evolving viewpoints. Distinguish between fleeting observations and foundational core convictions.',
      capabilities: [
        'Depth categorization (Observation, Reflection, Core Conviction)',
        'Thematic tagging and chronologic clarity',
        'Clean, distraction-free typographic writing surface',
        'Synthesis into the Second Self memory index',
      ],
      route: '/app/thoughts',
    },
    {
      id: 'reviewer',
      name: 'Daily Reviewer',
      badge: 'Evening Sanctuary',
      icon: CheckCircle2,
      headline: 'Disciplined Evening Introspection',
      description:
        'A structured ritual to close each day. Capture your primary accomplishment, acknowledge unresolved cognitive tensions, and calibrate your energetic capacity.',
      capabilities: [
        'Guided 3-part reflection prompts',
        'Energy level index (1 to 5) tracking cognitive rhythm',
        'Automated Second Self synthesis and evening feedback',
        'Longitudinal reflection logs for weekly review',
      ],
      route: '/app/reviewer',
    },
    {
      id: 'planner',
      name: 'Intentional Planner',
      badge: 'Daily Rhythms',
      icon: Calendar,
      headline: 'Intentions Over Infinite Checklists',
      description:
        'Structure your time blocks around deliberate focus windows directly aligned with your active goals. Resist the reactive impulse of arbitrary to-do lists.',
      capabilities: [
        'Day and focus block scheduling',
        'Explicit alignment with core product modules',
        'Priority calibration (High, Medium, Low)',
        'Simple, tactile completion states',
      ],
      route: '/app/planner',
    },
    {
      id: 'memory',
      name: 'Personal Memory Bank',
      badge: 'Identity Anchors',
      icon: Bookmark,
      headline: 'Curate Your Formative Identity Anchors',
      description:
        'Archive key moments, breakthroughs, and philosophical realizations that define your trajectory. Your Second Self draws upon these anchors to understand your baseline.',
      capabilities: [
        'Emotional resonance categorization (High, Deep, Transformative)',
        'Life chapter and year indexing',
        'Semantic tag discovery',
        'Immutable anchor preservation',
      ],
      route: '/app/memory',
    },
    {
      id: 'journeys',
      name: 'Journeys & Progress',
      badge: 'Macro Chapters',
      icon: Compass,
      headline: 'The Grand Chapters of Your Life',
      description:
        'Step back from the daily weeds to review macro narrative arcs. Track multi-stage life transformations spanning months and years.',
      capabilities: [
        'Multi-stage evolution tracking',
        'Narrative summaries of personal transformation',
        'Phase health and pacing calculations',
        'Visual milestone timeline',
      ],
      route: '/app/journeys',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-white/75 to-[#EAF5FF]/60 backdrop-blur-sm border-b border-[rgba(23,62,112,0.12)] py-18 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
            Architecture & Capabilities
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#172B45]">
            Product Capabilities
          </h1>
          <p className="text-lg text-[#4E6A8C] max-w-2xl mx-auto leading-relaxed">
            Eight integrated modules designed to support every dimension of intentional thinking, planning, reflecting, and evolving.
          </p>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.id}
                className="bg-white/80 p-8 rounded-xl border border-[rgba(23,62,112,0.12)] flex flex-col justify-between hover:border-[#2865AD]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-lg bg-[#EAF5FF] text-[#2865AD] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-semibold text-[#2865AD] uppercase tracking-wider">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#172B45] mb-1">{feat.name}</h3>
                  <p className="text-xs font-medium text-[#2865AD] mb-3">{feat.headline}</p>
                  <p className="text-sm text-[#4E6A8C] leading-relaxed mb-6">{feat.description}</p>

                  <div className="space-y-2 mb-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#172B45]">
                      Capabilities
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#4E6A8C]">
                      {feat.capabilities.map((c) => (
                        <li key={c} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2865AD] shrink-0"></span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-[rgba(23,62,112,0.12)] flex items-center justify-between">
                  <span className="text-xs text-[#4E6A8C]">Integrated Module</span>
                  <Link
                    href={feat.route}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2865AD] hover:text-[#173E70]"
                  >
                    <span>Open in App</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Architecture Note */}
        <div className="bg-white/80 p-8 rounded-xl border border-[rgba(23,62,112,0.12)] text-center space-y-4">
          <h3 className="text-xl font-bold text-[#172B45]">Everything Connected in Real Time</h3>
          <p className="text-sm text-[#4E6A8C] max-w-2xl mx-auto">
            These are not isolated tools. When you log a reflection in the Daily Reviewer, your Intelligence module instantly gains that context. When you crystallize an idea, you can link it directly to a goal.
          </p>
          <div className="pt-2">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] transition-colors"
            >
              <span>Get Started with All Modules</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
