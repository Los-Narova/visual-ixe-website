import React, { useState } from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import {
  Brain,
  Target,
  Sparkles,
  Compass,
  Calendar,
  CheckCircle2,
  Bookmark,
  Layers,
  ArrowRight,
  Shield,
  Layers as LayersIcon,
  ChevronRight,
  User,
} from 'lucide-react';

export function HomePage() {
  const [activeElement, setActiveElement] = useState<number>(0);
  const [activeModuleTab, setActiveModuleTab] = useState<'intelligence' | 'goals' | 'reviewer'>('intelligence');

  const fiveElements = [
    {
      title: 'Identity',
      desc: 'The foundational convictions, cognitive preferences, and intrinsic values that define how you perceive the world.',
      tag: 'Core Self',
    },
    {
      title: 'Experiences',
      desc: 'Formative events, lessons learned from challenges, and pivotal turning points archived with emotional depth.',
      tag: 'Life Chapters',
    },
    {
      title: 'Thoughts',
      desc: 'Emerging perspectives, unfiltered observations, and evolving viewpoints captured before they fade.',
      tag: 'Cognitive Stream',
    },
    {
      title: 'Goals',
      desc: 'Intentional ambitions translated into tangible milestone arcs, grounded in your real capacity and principles.',
      tag: 'Trajectory',
    },
    {
      title: 'Personal Context',
      desc: 'The living tapestry of your daily environment, relationships, energy rhythms, and creative priorities.',
      tag: 'Grounding Field',
    },
  ];

  const coreModules = [
    {
      name: 'Intelligence',
      desc: 'Context-aware interactive dialogue that reflects your thoughts through your own values and past reflections.',
      icon: Brain,
      route: '/app/intelligence',
    },
    {
      name: 'Goals',
      desc: 'Structure ambitions into meaningful stages, tracking real progress without artificial corporate gamification.',
      icon: Target,
      route: '/app/goals',
    },
    {
      name: 'Ideas',
      desc: 'Incubate nascent concepts, cross-pollinating sparks with active projects and personal convictions.',
      icon: Sparkles,
      route: '/app/ideas',
    },
    {
      name: 'Thoughts & Views',
      desc: 'A dedicated sanctuary for long-form contemplation, intellectual inquiry, and philosophical self-auditing.',
      icon: Layers,
      route: '/app/thoughts',
    },
    {
      name: 'Daily Reviewer',
      desc: 'Guided evening introspection that synthesizes accomplishments, acknowledges tensions, and measures cognitive energy.',
      icon: CheckCircle2,
      route: '/app/reviewer',
    },
    {
      name: 'Planner',
      desc: 'Organize each day around fundamental intentions rather than endless reactive checklists.',
      icon: Calendar,
      route: '/app/planner',
    },
    {
      name: 'Memory',
      desc: 'Curate your identity anchors—formative memories that clarify why you hold your convictions.',
      icon: Bookmark,
      route: '/app/memory',
    },
    {
      name: 'Journeys',
      desc: 'Long-term narrative arcs representing major life phases, creative transformations, and mastery.',
      icon: Compass,
      route: '/app/journeys',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* SECTION 1 — HERO */}
      <section className="relative overflow-hidden pt-18 pb-24 md:pt-28 md:pb-32 border-b border-[rgba(23,62,112,0.12)]">
        {/* Supplied futuristic architectural background (public/images/website-main-background.webp).
            cover + right-weighted positioning keeps the curved glass structures visible. */}
        <img
          src="/images/website-main-background.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-[62%_38%] lg:object-[74%_45%]"
        />
        {/* Subtle translucent white/blue washes only where text needs contrast */}
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/45 to-white/10" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#F5F9FD]/35 via-transparent to-[#F5F9FD]/75" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="glass-chip inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-full px-4 py-2 text-center text-[11px] sm:text-xs font-semibold text-[#2865AD] uppercase tracking-[0.12em] sm:tracking-wider">
                <span>Orbitseize Studios</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span>The Second Self Initiative</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#172B45] leading-[1.12]">
                Your Second Self. <br />
                <span className="text-[#2865AD]">A New Perspective on You.</span>
              </h1>
              <p className="text-lg sm:text-xl text-[#4E6A8C] max-w-2xl leading-relaxed">
                VISUAL-IXE is an evolving digital counterpart designed to understand your identity, thoughts, experiences, interests and ambitions — helping you explore yourself and turn intentions into meaningful progress.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/signup"
                  className="btn-primary-glass px-6 py-3.5 text-sm font-semibold text-white rounded-lg transition-all duration-200 flex items-center gap-2"
                >
                  <span>Explore VISUAL-IXE</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/second-self"
                  className="glass-chip px-6 py-3.5 text-sm font-semibold text-[#172B45] rounded-lg hover:bg-white/85 transition-colors duration-200"
                >
                  Discover the Second Self
                </Link>
              </div>

              <div className="pt-4 flex items-center gap-6 text-xs text-[#4E6A8C]">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#2865AD]" />
                  <span>Private by Architecture</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Brain className="w-4 h-4 text-[#2865AD]" />
                  <span>Personal Context Synthesizer</span>
                </div>
              </div>
            </div>

            {/* Right Abstract Visual: The Digital Counterpart Constellation */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="glass-panel w-full max-w-md rounded-3xl p-6">
                <div className="flex items-center justify-between border-b border-[rgba(23,62,112,0.12)] pb-3 mb-5 text-xs text-[#4E6A8C]">
                  <span className="font-semibold text-[#172B45]">COGNITIVE TOPOLOGY</span>
                  <span>5-Node Resonance</span>
                </div>

                {/* Interactive Resonance SVG */}
                <div className="relative aspect-square flex items-center justify-center">
                  <svg className="w-full h-full max-w-[320px]" viewBox="0 0 300 300" fill="none">
                    {/* Outer harmonic rings */}
                    <circle cx="150" cy="150" r="130" stroke="rgba(23,62,112,0.12)" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="150" cy="150" r="90" stroke="rgba(23,62,112,0.12)" strokeWidth="1" />
                    <circle cx="150" cy="150" r="45" stroke="#2865AD" strokeWidth="1.5" strokeOpacity="0.3" />

                    {/* Connecting constellation lines */}
                    <line x1="150" y1="50" x2="245" y2="120" stroke="#2865AD" strokeWidth="1.5" strokeOpacity="0.4" />
                    <line x1="245" y1="120" x2="210" y2="235" stroke="#2865AD" strokeWidth="1.5" strokeOpacity="0.4" />
                    <line x1="210" y1="235" x2="90" y2="235" stroke="#2865AD" strokeWidth="1.5" strokeOpacity="0.4" />
                    <line x1="90" y1="235" x2="55" y2="120" stroke="#2865AD" strokeWidth="1.5" strokeOpacity="0.4" />
                    <line x1="55" y1="120" x2="150" y2="50" stroke="#2865AD" strokeWidth="1.5" strokeOpacity="0.4" />

                    {/* Radial lines to core */}
                    <line x1="150" y1="150" x2="150" y2="50" stroke="#2865AD" strokeWidth="1.5" />
                    <line x1="150" y1="150" x2="245" y2="120" stroke="#2865AD" strokeWidth="1.5" />
                    <line x1="150" y1="150" x2="210" y2="235" stroke="#2865AD" strokeWidth="1.5" />
                    <line x1="150" y1="150" x2="90" y2="235" stroke="#2865AD" strokeWidth="1.5" />
                    <line x1="150" y1="150" x2="55" y2="120" stroke="#2865AD" strokeWidth="1.5" />

                    {/* Node 1: Identity */}
                    <circle cx="150" cy="50" r="14" fill="#FFFFFF" stroke="#2865AD" strokeWidth="2" />
                    <text x="150" y="54" textAnchor="middle" fontSize="9" fontWeight="700" fill="#172B45">ID</text>

                    {/* Node 2: Thoughts */}
                    <circle cx="245" cy="120" r="14" fill="#FFFFFF" stroke="#2865AD" strokeWidth="2" />
                    <text x="245" y="124" textAnchor="middle" fontSize="9" fontWeight="700" fill="#172B45">TH</text>

                    {/* Node 3: Goals */}
                    <circle cx="210" cy="235" r="14" fill="#FFFFFF" stroke="#2865AD" strokeWidth="2" />
                    <text x="210" y="239" textAnchor="middle" fontSize="9" fontWeight="700" fill="#172B45">GO</text>

                    {/* Node 4: Experiences */}
                    <circle cx="90" cy="235" r="14" fill="#FFFFFF" stroke="#2865AD" strokeWidth="2" />
                    <text x="90" y="239" textAnchor="middle" fontSize="9" fontWeight="700" fill="#172B45">EX</text>

                    {/* Node 5: Context */}
                    <circle cx="55" cy="120" r="14" fill="#FFFFFF" stroke="#2865AD" strokeWidth="2" />
                    <text x="55" y="124" textAnchor="middle" fontSize="9" fontWeight="700" fill="#172B45">CX</text>

                    {/* Center: Second Self Core */}
                    <circle cx="150" cy="150" r="22" fill="#2865AD" />
                    <circle cx="150" cy="150" r="26" stroke="#2865AD" strokeWidth="1" strokeOpacity="0.4" />
                    <text x="150" y="154" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">SELF</text>
                  </svg>
                </div>

                <div className="mt-4 pt-3 border-t border-[rgba(23,62,112,0.12)] text-center">
                  <p className="text-xs text-[#4E6A8C]">
                    Dynamic equilibrium between internal values, ongoing thoughts, and tangible life progress.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — PRODUCT INTRODUCTION */}
      <section className="py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
            Product Philosophy
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
            More Than an Application. A Second Self.
          </h2>
          <p className="text-base sm:text-lg text-[#4E6A8C] leading-relaxed">
            Most digital tools treat human beings as task-processing units. They measure output without context and reward frenetic busyness. VISUAL-IXE was conceived on a fundamentally different premise: that the most profound use of technology is to act as an unhurried, perceptive companion that preserves your identity, reflects your genuine values, and grounds your daily actions in long-term purpose.
          </p>
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            <div className="bg-white/80 p-6 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <h3 className="font-semibold text-[#172B45] text-base mb-2">Reflective, Not Prescriptive</h3>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                Rather than dictating who you should be, VISUAL-IXE helps you see who you already are and who you are actively becoming.
              </p>
            </div>
            <div className="bg-white/80 p-6 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <h3 className="font-semibold text-[#172B45] text-base mb-2">Unified Cognitive Context</h3>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                Your goals, thoughts, reviews, and memories do not live in fragmented silos. They continuously inform one coherent counterpart.
              </p>
            </div>
            <div className="bg-white/80 p-6 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <h3 className="font-semibold text-[#172B45] text-base mb-2">Intentional Agency</h3>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                You retain complete sovereignty over your data and reflections. Your Second Self exists solely in service of your agency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — SECOND SELF: FIVE INTERCONNECTED ELEMENTS */}
      <section className="py-20 md:py-28 bg-white/50 backdrop-blur-sm border-y border-[rgba(23,62,112,0.12)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
              Conceptual Architecture
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
              Five Interconnected Elements
            </h2>
            <p className="text-[#4E6A8C] text-base">
              The Second Self is synthesized from five foundational dimensions that continuously cross-reference and illuminate one another.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {fiveElements.map((elem, idx) => {
              const isSelected = activeElement === idx;
              return (
                <button
                  key={elem.title}
                  type="button"
                  onClick={() => setActiveElement(idx)}
                  className={`text-left p-6 rounded-xl transition-all duration-200 border ${
                    isSelected
                      ? 'bg-[#EAF5FF] border-[#2865AD] shadow-sm'
                      : 'bg-white/60 border-[rgba(23,62,112,0.12)] hover:bg-white'
                  }`}
                >
                  <div className="text-xs text-[#4E6A8C] font-mono mb-2">0{idx + 1}</div>
                  <h3 className="text-lg font-bold text-[#172B45] mb-2">{elem.title}</h3>
                  <div className="text-xs text-[#2865AD] font-medium mb-3">{elem.tag}</div>
                  <p className="text-xs text-[#4E6A8C] leading-relaxed">{elem.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Active Element Detail Callout */}
          <div className="mt-8 p-6 bg-white/60 rounded-xl border border-[rgba(23,62,112,0.12)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-[#2865AD] uppercase tracking-wider">
                Active Dimension In Focus
              </span>
              <h4 className="text-lg font-bold text-[#172B45] mt-1">
                {fiveElements[activeElement].title} — {fiveElements[activeElement].tag}
              </h4>
              <p className="text-sm text-[#4E6A8C] max-w-3xl mt-1">
                {fiveElements[activeElement].desc} In the application, this informs how the Intelligence module answers your queries and how the Daily Reviewer calibrates insights.
              </p>
            </div>
            <Link
              href="/second-self"
              className="px-4 py-2 text-xs font-semibold text-[#2865AD] bg-white/80 border border-[#2865AD] rounded-lg hover:bg-[#EAF5FF] transition-colors whitespace-nowrap"
            >
              Learn More About Second Self
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4 — HOW IT WORKS: FOUR STAGES */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
              The Unfolding Process
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
              How VISUAL-IXE Operates
            </h2>
            <p className="text-[#4E6A8C] text-base">
              A gradual, dignified journey of deepening self-understanding and disciplined execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white/80 p-7 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <div className="text-2xl font-bold text-[#2865AD] mb-3 font-mono">01</div>
              <h3 className="text-lg font-bold text-[#172B45] mb-2">Introduce Yourself</h3>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                Define your foundational identity anchors, core convictions, current tensions, and the creative or personal focus areas that matter deeply to you.
              </p>
            </div>

            <div className="bg-white/80 p-7 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <div className="text-2xl font-bold text-[#2865AD] mb-3 font-mono">02</div>
              <h3 className="text-lg font-bold text-[#172B45] mb-2">Build Understanding</h3>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                As you capture thoughts, log evening reviews, and articulate ideas, VISUAL-IXE identifies thematic patterns, emotional rhythms, and subconscious priorities.
              </p>
            </div>

            <div className="bg-white/80 p-7 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <div className="text-2xl font-bold text-[#2865AD] mb-3 font-mono">03</div>
              <h3 className="text-lg font-bold text-[#172B45] mb-2">Explore Possibilities</h3>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                Engage in reflective dialogue with your Second Self to test ideas, stress-test decisions against past lessons, and uncover angles you might have overlooked.
              </p>
            </div>

            <div className="bg-white/80 p-7 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <div className="text-2xl font-bold text-[#2865AD] mb-3 font-mono">04</div>
              <h3 className="text-lg font-bold text-[#172B45] mb-2">Turn Intentions into Progress</h3>
              <p className="text-sm text-[#4E6A8C] leading-relaxed">
                Translate abstract ambitions into structured milestone journeys and intentional daily plans, celebrating authentic compounding growth over shallow velocity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 — CORE MODULES */}
      <section className="py-20 md:py-28 bg-white/50 backdrop-blur-sm border-y border-[rgba(23,62,112,0.12)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
              Application Architecture
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
              Integrated Product Modules
            </h2>
            <p className="text-[#4E6A8C] text-base">
              Each module serves a distinct cognitive purpose, unified within one seamless protected application environment.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.name}
                  className="p-6 bg-white/60 rounded-xl border border-[rgba(23,62,112,0.12)] flex flex-col justify-between hover:border-[#2865AD]/50 transition-colors"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-white/80 border border-[rgba(23,62,112,0.12)] flex items-center justify-center text-[#2865AD] mb-4 shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#172B45] mb-2">{mod.name}</h3>
                    <p className="text-xs text-[#4E6A8C] leading-relaxed">{mod.desc}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-[rgba(23,62,112,0.12)]">
                    <Link
                      href={mod.route}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2865AD] hover:text-[#173E70]"
                    >
                      <span>Explore Module</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — PRODUCT EXPERIENCE PREVIEW */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
              Product Experience Preview
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
              Inside the Protected Environment
            </h2>
            <p className="text-[#4E6A8C] text-base">
              A glimpse into the actual VISUAL-IXE application environment—clean, quiet, and deeply focused on you.
            </p>
          </div>

          {/* Interactive Mockup Container */}
          <div className="glass-panel rounded-3xl overflow-hidden">
            {/* Mockup Header bar */}
            <div className="bg-white/55 backdrop-blur-sm border-b border-[rgba(23,62,112,0.12)] px-6 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[#D8ECFF]"></div>
                <div className="w-3 h-3 rounded-full bg-[#D8ECFF]"></div>
                <div className="w-3 h-3 rounded-full bg-[#D8ECFF]"></div>
                <span className="text-xs text-[#4E6A8C] ml-2 font-mono">visual-ixe.orbitseize.com/app/dashboard</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setActiveModuleTab('intelligence')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors ${
                    activeModuleTab === 'intelligence'
                      ? 'bg-[#EAF5FF] text-[#2865AD]'
                      : 'text-[#4E6A8C] hover:text-[#172B45]'
                  }`}
                >
                  Intelligence
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModuleTab('goals')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors ${
                    activeModuleTab === 'goals'
                      ? 'bg-[#EAF5FF] text-[#2865AD]'
                      : 'text-[#4E6A8C] hover:text-[#172B45]'
                  }`}
                >
                  Goals
                </button>
                <button
                  type="button"
                  onClick={() => setActiveModuleTab('reviewer')}
                  className={`px-3 py-1 rounded-md font-medium transition-colors ${
                    activeModuleTab === 'reviewer'
                      ? 'bg-[#EAF5FF] text-[#2865AD]'
                      : 'text-[#4E6A8C] hover:text-[#172B45]'
                  }`}
                >
                  Reviewer
                </button>
              </div>
            </div>

            {/* Mockup Body Content */}
            <div className="p-8">
              {activeModuleTab === 'intelligence' && (
                <div className="space-y-4 max-w-3xl mx-auto">
                  <div className="bg-white/60 p-4 rounded-xl border border-[rgba(23,62,112,0.12)] text-sm text-[#172B45]">
                    <div className="text-xs font-semibold text-[#4E6A8C] mb-1">YOU</div>
                    <p>I find myself hesitating between expanding my research into spatial interfaces or polishing the memory engine. What does my past context suggest?</p>
                  </div>
                  <div className="bg-[#EAF5FF]/60 p-5 rounded-xl border border-[#2865AD]/20 text-sm text-[#172B45]">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#2865AD] mb-2">
                      <span>SECOND SELF SYNTHESIS</span>
                      <span className="font-mono">Context: 2 Anchors · 1 Reflection</span>
                    </div>
                    <p className="leading-relaxed">
                      "Looking back at your conviction from late autumn ('Foundational integrity precedes novel surfaces'), your memory engine is the bedrock upon which spatial interfaces will eventually rest. Polishing the memory architecture now creates structural confidence."
                    </p>
                  </div>
                </div>
              )}

              {activeModuleTab === 'goals' && (
                <div className="space-y-4 max-w-3xl mx-auto">
                  <div className="p-5 bg-white/60 rounded-xl border border-[rgba(23,62,112,0.12)] flex items-center justify-between">
                    <div>
                      <div className="text-xs text-[#2865AD] font-semibold uppercase">CREATIVE AMBITION</div>
                      <h4 className="font-bold text-[#172B45] text-base mt-1">Design Autonomous Thought Synthesis Engine</h4>
                      <p className="text-xs text-[#4E6A8C] mt-1">3 of 4 Milestones Reached · Target: November 2026</p>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-bold font-mono text-[#2865AD]">75%</span>
                    </div>
                  </div>
                </div>
              )}

              {activeModuleTab === 'reviewer' && (
                <div className="space-y-4 max-w-3xl mx-auto">
                  <div className="p-5 bg-white/60 rounded-xl border border-[rgba(23,62,112,0.12)]">
                    <div className="text-xs text-[#4E6A8C] font-semibold uppercase mb-2">EVENING COGNITIVE REFLECTION</div>
                    <p className="text-sm text-[#172B45] mb-3">
                      <strong>Accomplishment:</strong> Completed deep memory indexing schema and validated public-to-application user journey.
                    </p>
                    <p className="text-xs text-[#4E6A8C] italic">
                      "Energy remains disciplined. Notice how quiet environments amplify clarity."
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-8 pt-6 border-t border-[rgba(23,62,112,0.12)] flex items-center justify-between">
                <span className="text-xs text-[#4E6A8C]">Preview Mode · Live in protected application at /app</span>
                <Link
                  href="/app"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] transition-colors"
                >
                  Enter Application
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — PERSONALIZATION */}
      <section className="py-20 md:py-28 bg-white/50 backdrop-blur-sm border-b border-[rgba(23,62,112,0.12)]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
            Personal Context Engine
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
            Rooted in Your Real Living Context
          </h2>
          <p className="text-base sm:text-lg text-[#4E6A8C] leading-relaxed">
            Generic AI models lack memory, continuity, and human understanding. VISUAL-IXE gains its perceptive depth because it is anchored in your explicit personal context—your energy rhythms, your life chapters, your past lessons, and your non-negotiable boundaries.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-left pt-6">
            <div className="p-6 rounded-xl border border-[rgba(23,62,112,0.12)] bg-white/60">
              <h3 className="font-bold text-[#172B45] mb-2 text-base">Longitudinal Continuity</h3>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                Conversations aren’t discarded when you close the tab. Your Second Self remembers the dilemma you wrestled with three months ago and connects it to today’s decision.
              </p>
            </div>
            <div className="p-6 rounded-xl border border-[rgba(23,62,112,0.12)] bg-white/60">
              <h3 className="font-bold text-[#172B45] mb-2 text-base">Value-Based Calibration</h3>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                When you define integrity, patience, or rigor as your personal values, the system evaluates options against those standards, acting as an honest mirror.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — FUTURE DEVELOPMENT */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
              Research & Vision
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172B45]">
              Future Horizons
            </h2>
            <p className="text-[#4E6A8C] text-base">
              The Second Self is an evolving architecture. Orbitseize Studios is actively exploring next-generation modalities currently in research.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <span className="text-[11px] font-semibold text-[#2865AD] uppercase tracking-wider">In Laboratory</span>
              <h3 className="text-base font-bold text-[#172B45] mt-2 mb-2">3D Second Self</h3>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                An interactive spatial counterpart capable of embodied presence in virtual environments, rendering identity topology as an explorable structure.
              </p>
            </div>

            <div className="p-6 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <span className="text-[11px] font-semibold text-[#2865AD] uppercase tracking-wider">In Research</span>
              <h3 className="text-base font-bold text-[#172B45] mt-2 mb-2">Visual Exploration</h3>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                Dynamic mental graph rendering that maps semantic relationships between your memories, aspirations, and active dilemmas.
              </p>
            </div>

            <div className="p-6 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <span className="text-[11px] font-semibold text-[#2865AD] uppercase tracking-wider">Prototype</span>
              <h3 className="text-base font-bold text-[#172B45] mt-2 mb-2">Presentation Generation</h3>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                Synthesizing your long-term research and personal philosophies into structured executive presentations and philosophical essays.
              </p>
            </div>

            <div className="p-6 bg-white/80 rounded-xl border border-[rgba(23,62,112,0.12)]">
              <span className="text-[11px] font-semibold text-[#2865AD] uppercase tracking-wider">Planned</span>
              <h3 className="text-base font-bold text-[#172B45] mt-2 mb-2">Expanded Intelligence</h3>
              <p className="text-xs text-[#4E6A8C] leading-relaxed">
                Multi-perspective stress testing where your Second Self simulates critical counter-arguments from historical thinkers and contrarian perspectives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — FOUNDER PREVIEW */}
      <section className="py-20 md:py-28 bg-white/50 backdrop-blur-sm border-y border-[rgba(23,62,112,0.12)]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            {/* Reserved Portrait Area */}
            <div className="md:col-span-5">
              <div className="aspect-4/5 rounded-3xl bg-gradient-to-br from-white/75 to-[#EAF5FF]/70 backdrop-blur-sm border border-white/70 shadow-[0_14px_36px_rgba(23,62,112,0.10)] flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-white/80 border border-[rgba(23,62,112,0.12)] flex items-center justify-center text-[#2865AD] mb-4 shadow-2xs">
                  <User className="w-10 h-10 stroke-[1.5]" />
                </div>
                <div className="text-xs font-semibold text-[#172B45] uppercase tracking-wider">
                  Founder Reserved Space
                </div>
                <div className="text-xs text-[#4E6A8C] mt-1">
                  Orbitseize Studios Leadership
                </div>
              </div>
            </div>

            {/* Founder Philosophy & Note */}
            <div className="md:col-span-7 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
                Studio Perspective
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-[#172B45]">
                "Technology Must Elevate Self-Perception."
              </h2>
              <div className="space-y-4 text-sm text-[#4E6A8C] leading-relaxed">
                <p>
                  At Orbitseize Studios, we believe the next era of digital computing is not about algorithmic speed or automating human presence away. It is about crafting profound tools for human introspection.
                </p>
                <p>
                  VISUAL-IXE was designed to be the antidote to technological fragmentation. A digital Second Self that quietly listens, organizes your genuine intentions, and supports your personal evolution with uncompromising elegance.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/founder"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2865AD] hover:text-[#173E70]"
                >
                  <span>Read the Studio Philosophy & Founder Perspective</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — CALL TO ACTION */}
      <section className="relative overflow-hidden py-20 md:py-28 bg-gradient-to-br from-[#173E70] via-[#1D4E86] to-[#2865AD] text-white text-center">
        <div aria-hidden="true" className="absolute -top-32 right-[8%] h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-40 left-[4%] h-96 w-96 rounded-full bg-[#D8ECFF]/15 blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-6 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D8ECFF]">
            Begin Your Evolution
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Explore a Different Perspective of Yourself.
          </h2>
          <p className="text-base text-[#D8ECFF] max-w-xl mx-auto leading-relaxed">
            Create your account to step into VISUAL-IXE. Experience your digital counterpart in an environment crafted for intentional clarity.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/signup"
              className="px-6 py-3.5 text-sm font-semibold text-[#173E70] bg-white/90 backdrop-blur-sm rounded-lg hover:bg-[#EAF5FF] transition-colors shadow-[0_10px_28px_rgba(10,30,60,0.35)]"
            >
              Get Started
            </Link>
            <Link
              href="/second-self"
              className="px-6 py-3.5 text-sm font-semibold text-white border border-white/35 bg-white/5 backdrop-blur-sm rounded-lg hover:bg-white/15 transition-colors"
            >
              Discover VISUAL-IXE
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
