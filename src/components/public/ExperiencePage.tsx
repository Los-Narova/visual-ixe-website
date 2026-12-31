import React, { useState } from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import { ArrowRight, Sparkles, Send, CheckCircle, Brain, Target, MessageSquare } from 'lucide-react';

export function ExperiencePage() {
  const [selectedPrompt, setSelectedPrompt] = useState<number>(0);
  const [customQuery, setCustomQuery] = useState('');
  const [sampleReply, setSampleReply] = useState<string | null>(null);

  const sampleInteractions = [
    {
      query: 'I am struggling to balance creative experimentation with shipping our core feature. What does my context suggest?',
      response:
        'In your formative anchor ("The Inception of Orbitseize Studios"), you established that long-term depth compounds faster than hurried velocity. Furthermore, your active goal "Design Autonomous Thought Synthesis Engine" is already at 75%. Recommendation: Protect two 90-minute morning focus blocks exclusively for core execution, and allocate Friday afternoons for unrestricted creative experimentation.',
      anchors: ['Goal: Synthesis Engine', 'Anchor: Studio Inception', 'Energy: High'],
    },
    {
      query: 'How do I know if this new research direction is an authentic interest or just a shiny distraction?',
      response:
        'Look at your Thoughts repository. When an interest is genuine for you, it tends to reconnect with your core convictions around human agency and cognitive clarity. If after three days of silent reflection the tension remains unresolved, create an "exploring" entry in your Ideas incubator without immediately committing calendar time.',
      anchors: ['Thought: The Illusion of Single-Threaded Identity', 'Principle: Patience over Frantic Output'],
    },
    {
      query: 'Reflect on my weekly review trends. Where is my cognitive energy being taxed?',
      response:
        'Across your last 14 evening reviews, your energy index averages 4.1 on days with focused solitary deep work, but drops to 2.4 on days fragmented by more than three external meetings. Your Second Self recommends batching all alignment discussions into Tuesday and Thursday afternoons.',
      anchors: ['14 Daily Reviews Analyzed', 'Energy Metric Correlation'],
    },
  ];

  const handleTestQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) return;
    setSampleReply(
      `Observing your inquiry: "${customQuery}". In the VISUAL-IXE application, this would be cross-referenced against your active goals, identity profile, and past reflections to provide an honest, personalized response that honors your values.`
    );
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-b from-white/75 to-[#EAF5FF]/60 backdrop-blur-sm border-b border-[rgba(23,62,112,0.12)] py-18 md:py-24">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
            Interactive Demonstration
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#172B45]">
            Product Experience Preview
          </h1>
          <p className="text-lg text-[#4E6A8C] max-w-2xl mx-auto leading-relaxed">
            Experience how the Second Self thinks, synthesizes, and reflects with you in an unhurried, contextually grounded manner.
          </p>
        </div>
      </section>

      {/* Main Interactive Demo Container */}
      <section className="py-16 md:py-24 max-w-5xl mx-auto px-6 space-y-12">
        <div className="glass-panel rounded-3xl overflow-hidden">
          {/* Top Control Bar */}
          <div className="border-b border-[rgba(23,62,112,0.12)] p-6 bg-white/55 backdrop-blur-sm flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2865AD]">
                Simulation Mode
              </span>
              <h2 className="text-lg font-bold text-[#172B45]">
                Second Self Dialogue Synthesis
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span className="text-xs text-[#4E6A8C]">Personal Context Engine Active</span>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            {/* Prompt Selector Pills */}
            <div>
              <label className="block text-xs font-semibold text-[#172B45] uppercase tracking-wider mb-3">
                Choose a Representative Scenario:
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {sampleInteractions.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedPrompt(idx);
                      setSampleReply(null);
                    }}
                    className={`text-left p-4 rounded-xl border text-xs leading-relaxed transition-colors ${
                      selectedPrompt === idx && !sampleReply
                        ? 'border-[#2865AD] bg-[#EAF5FF] text-[#172B45] font-medium'
                        : 'border-[rgba(23,62,112,0.12)] bg-white/80 text-[#4E6A8C] hover:border-[#D8ECFF]'
                    }`}
                  >
                    "{item.query.slice(0, 75)}..."
                  </button>
                ))}
              </div>
            </div>

            {/* Conversation Render Box */}
            <div className="space-y-4 pt-4 border-t border-[rgba(23,62,112,0.12)]">
              {/* User Bubble */}
              <div className="bg-white/60 backdrop-blur-sm p-5 rounded-xl border border-[rgba(23,62,112,0.12)]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#4E6A8C] mb-2">
                  <div className="w-5 h-5 rounded-full bg-[#172B45] text-white flex items-center justify-center text-[10px]">
                    U
                  </div>
                  <span>YOUR QUERY</span>
                </div>
                <p className="text-sm text-[#172B45] font-medium leading-relaxed">
                  {sampleReply ? customQuery : sampleInteractions[selectedPrompt].query}
                </p>
              </div>

              {/* Second Self Response Bubble */}
              <div className="bg-[#EAF5FF]/70 p-6 rounded-xl border border-[#2865AD]/30">
                <div className="flex items-center justify-between text-xs font-semibold text-[#2865AD] mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-[#2865AD] text-white flex items-center justify-center text-[10px]">
                      <Brain className="w-3 h-3" />
                    </div>
                    <span>VISUAL-IXE SECOND SELF</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#4E6A8C]">Context Synthesized</span>
                </div>

                <p className="text-sm text-[#172B45] leading-relaxed mb-4">
                  {sampleReply || sampleInteractions[selectedPrompt].response}
                </p>

                {/* Grounding Pillars */}
                <div className="pt-3 border-t border-[#2865AD]/20 flex flex-wrap items-center gap-2 text-[11px] text-[#4E6A8C]">
                  <span className="font-semibold text-[#2865AD]">Context Pillars:</span>
                  {(sampleReply ? ['Identity Anchors', 'Core Convictions'] : sampleInteractions[selectedPrompt].anchors).map(
                    (anchor) => (
                      <span
                        key={anchor}
                        className="px-2 py-0.5 rounded bg-white/80 border border-[#2865AD]/20 text-[#172B45]"
                      >
                        {anchor}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Try Custom Query Input */}
            <form onSubmit={handleTestQuery} className="pt-4 border-t border-[rgba(23,62,112,0.12)] space-y-3">
              <label htmlFor="custom-query" className="block text-xs font-semibold text-[#172B45] uppercase tracking-wider">
                Or Type a Sample Inquiry:
              </label>
              <div className="flex gap-2">
                <input
                  id="custom-query"
                  type="text"
                  value={customQuery}
                  onChange={(e) => setCustomQuery(e.target.value)}
                  placeholder="e.g. How should I navigate my current creative tension?"
                  className="flex-1 px-4 py-2.5 bg-[#F5F9FD] border border-[rgba(23,62,112,0.12)] rounded-lg text-sm text-[#172B45] focus:outline-none focus:border-[#2865AD] focus:bg-white transition-colors"
                />
                <button
                  type="submit"
                  disabled={!customQuery.trim()}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] disabled:opacity-50 transition-colors flex items-center gap-1.5 shrink-0"
                >
                  <span>Test Synthesis</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Experience Walkthrough Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/80 p-6 rounded-xl border border-[rgba(23,62,112,0.12)]">
            <Target className="w-6 h-6 text-[#2865AD] mb-3" />
            <h3 className="font-bold text-[#172B45] text-base mb-1">Living Goals</h3>
            <p className="text-xs text-[#4E6A8C] leading-relaxed">
              Goals are dynamic trajectories, constantly recalibrating as your reflections and reviews evolve.
            </p>
          </div>

          <div className="bg-white/80 p-6 rounded-xl border border-[rgba(23,62,112,0.12)]">
            <MessageSquare className="w-6 h-6 text-[#2865AD] mb-3" />
            <h3 className="font-bold text-[#172B45] text-base mb-1">Deep Contemplation</h3>
            <p className="text-xs text-[#4E6A8C] leading-relaxed">
              A serene writing environment that honors the nuance and complexity of your personal worldview.
            </p>
          </div>

          <div className="bg-white/80 p-6 rounded-xl border border-[rgba(23,62,112,0.12)]">
            <Brain className="w-6 h-6 text-[#2865AD] mb-3" />
            <h3 className="font-bold text-[#172B45] text-base mb-1">Persistent Memory</h3>
            <p className="text-xs text-[#4E6A8C] leading-relaxed">
              Your Second Self retains what matters across months and years, bridging past epiphanies to present challenges.
            </p>
          </div>
        </div>

        {/* Action Callout */}
        <div className="bg-white/80 p-8 rounded-xl border border-[rgba(23,62,112,0.12)] text-center space-y-4">
          <h3 className="text-xl font-bold text-[#172B45]">Enter the Real Application Environment</h3>
          <p className="text-sm text-[#4E6A8C] max-w-xl mx-auto">
            Ready to initialize your own personal Second Self and begin your longitudinal reflection journal?
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <Link
              href="/signup"
              className="px-6 py-3 text-sm font-semibold text-white bg-[#2865AD] rounded-lg hover:bg-[#173E70] transition-colors"
            >
              Create Account
            </Link>
            <Link
              href="/login"
              className="px-6 py-3 text-sm font-semibold text-[#172B45] border border-[rgba(23,62,112,0.12)] rounded-lg hover:bg-[#F5F9FD] transition-colors"
            >
              Sign In to Second Self
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
