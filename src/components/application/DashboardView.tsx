import React from 'react';
import { Link } from '../../lib/router/RouterContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { generateSecondSelfGreeting, calculateAggregateProgress } from '../../lib/app/data-engine.ts';
import {
  Brain,
  Target,
  Sparkles,
  CheckCircle2,
  Calendar,
  Compass,
  ArrowRight,
  Bookmark,
  Layers,
  ChevronRight,
} from 'lucide-react';

export function DashboardView() {
  const { user } = useAuth();
  const { goals, ideas, thoughts, plans, reviews, journeys } = useAppData();

  const greetingInfo = generateSecondSelfGreeting(user?.fullName || 'Alex');
  const aggregateGoalProgress = calculateAggregateProgress(goals);
  const latestReview = reviews[0];
  const upcomingPlans = plans.filter((p) => !p.completed).slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Top Personalized Greeting & Second Self Prompt */}
      <div className="bg-white rounded-2xl border border-[#E5EAF0] p-6 md:p-8 space-y-4 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5EAF0] pb-6">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
              Cognitive Equilibrium
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#14243A]">
              {greetingInfo.greeting}
            </h1>
            <p className="text-sm text-[#64748B] mt-1">
              Your Second Self is active. Current focus:{' '}
              <span className="font-semibold text-[#14243A]">
                {user?.focusArea || 'Synthesis of AI Counterparts & Digital Agency'}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/app/intelligence"
              className="px-4 py-2 text-xs font-semibold text-white bg-[#2457A7] rounded-lg hover:bg-[#1b4382] transition-colors flex items-center gap-2 shadow-sm"
            >
              <Brain className="w-4 h-4" />
              <span>Inquire with Second Self</span>
            </Link>
          </div>
        </div>

        {/* Second Self Proactive Insight */}
        <div className="p-4 bg-[#EAF3FF]/60 rounded-xl border border-[#2457A7]/20 flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#2457A7] text-white flex items-center justify-center shrink-0 mt-0.5">
            <Brain className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <div className="text-xs font-bold text-[#2457A7] uppercase tracking-wider">
              Second Self Perspective
            </div>
            <p className="text-xs sm:text-sm text-[#14243A] leading-relaxed">
              "{greetingInfo.perspectivePrompt} You have completed{' '}
              <strong className="text-[#2457A7]">{aggregateGoalProgress}%</strong> of your active milestones. Notice where your energy naturally gathers today."
            </p>
          </div>
        </div>
      </div>

      {/* Main Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 cols): Goals, Plans, Recent Thoughts */}
        <div className="lg:col-span-8 space-y-8">
          {/* Active Goals Overview */}
          <div className="bg-white rounded-2xl border border-[#E5EAF0] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[#2457A7]" />
                <h2 className="text-base font-bold text-[#14243A]">Active Goals & Trajectories</h2>
              </div>
              <Link
                href="/app/goals"
                className="text-xs font-semibold text-[#2457A7] hover:underline flex items-center gap-1"
              >
                <span>View all ({goals.length})</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              {goals.slice(0, 3).map((goal) => (
                <div
                  key={goal.id}
                  className="p-4 bg-[#F7F9FC] rounded-xl border border-[#E5EAF0] hover:border-[#2457A7]/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <span className="text-[10px] font-semibold text-[#2457A7] uppercase tracking-wider">
                        {goal.category}
                      </span>
                      <h3 className="text-sm font-bold text-[#14243A] mt-0.5">{goal.title}</h3>
                    </div>
                    <span className="text-base font-bold font-mono text-[#2457A7]">{goal.progress}%</span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 bg-[#E5EAF0] rounded-full overflow-hidden mb-2">
                    <div
                      className="h-full bg-[#2457A7] rounded-full transition-all duration-300"
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                    <span>
                      {goal.milestones.filter((m) => m.completed).length} of {goal.milestones.length} milestones reached
                    </span>
                    <span>Target: {goal.targetDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Intentional Focus Blocks */}
          <div className="bg-white rounded-2xl border border-[#E5EAF0] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#2457A7]" />
                <h2 className="text-base font-bold text-[#14243A]">Today's Intentional Focus Blocks</h2>
              </div>
              <Link
                href="/app/planner"
                className="text-xs font-semibold text-[#2457A7] hover:underline flex items-center gap-1"
              >
                <span>Open Planner</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {upcomingPlans.length === 0 ? (
              <p className="text-xs text-[#64748B] italic">No active blocks remaining for today.</p>
            ) : (
              <div className="space-y-3">
                {upcomingPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="p-3.5 bg-[#F7F9FC] rounded-xl border border-[#E5EAF0] flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#14243A]">{plan.title}</div>
                      <div className="text-[11px] text-[#64748B] mt-0.5">
                        {plan.timeBlock} · <span className="text-[#2457A7]">{plan.moduleAlignment}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                      {plan.priority}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Thoughts & Perspectives */}
          <div className="bg-white rounded-2xl border border-[#E5EAF0] p-6 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#2457A7]" />
                <h2 className="text-base font-bold text-[#14243A]">Recent Thoughts & Reflections</h2>
              </div>
              <Link
                href="/app/thoughts"
                className="text-xs font-semibold text-[#2457A7] hover:underline flex items-center gap-1"
              >
                <span>All Thoughts</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-4">
              {thoughts.slice(0, 2).map((th) => (
                <div key={th.id} className="p-4 bg-[#F7F9FC] rounded-xl border border-[#E5EAF0] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#2457A7]">{th.theme}</span>
                    <span className="text-[#64748B] text-[11px]">{th.date}</span>
                  </div>
                  <h3 className="font-bold text-sm text-[#14243A]">{th.title}</h3>
                  <p className="text-xs text-[#64748B] line-clamp-2 leading-relaxed">{th.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Evening Reviewer, Ideas, Journeys */}
        <div className="lg:col-span-4 space-y-8">
          {/* Daily Reviewer Prompt */}
          <div className="bg-white rounded-2xl border border-[#E5EAF0] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-[#2457A7]">
              <CheckCircle2 className="w-5 h-5" />
              <h2 className="text-base font-bold text-[#14243A]">Daily Reviewer</h2>
            </div>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Evening reflection anchors your day’s learnings and feeds your Second Self’s longitudinal memory.
            </p>

            {latestReview && (
              <div className="p-3 bg-[#F7F9FC] rounded-lg border border-[#E5EAF0] space-y-1.5 text-xs">
                <div className="font-semibold text-[#14243A]">Last Logged Observation:</div>
                <p className="text-[#64748B] italic">"{latestReview.mindfulObservation}"</p>
                <div className="text-[11px] text-[#2457A7] font-semibold pt-1">
                  Cognitive Energy Index: {latestReview.energyLevel}/5
                </div>
              </div>
            )}

            <Link
              href="/app/reviewer"
              className="w-full py-2.5 px-4 text-xs font-semibold text-[#2457A7] bg-[#EAF3FF] rounded-lg hover:bg-[#d8e8fc] transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Begin Evening Review</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Ideas Incubator Quick Peek */}
          <div className="bg-white rounded-2xl border border-[#E5EAF0] p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#2457A7]" />
                <h2 className="text-base font-bold text-[#14243A]">Ideas Incubator</h2>
              </div>
              <Link href="/app/ideas" className="text-xs text-[#2457A7] font-semibold hover:underline">
                View ({ideas.length})
              </Link>
            </div>

            <div className="space-y-3">
              {ideas.slice(0, 2).map((idea) => (
                <div key={idea.id} className="p-3 bg-[#F7F9FC] rounded-lg border border-[#E5EAF0]">
                  <div className="text-xs font-bold text-[#14243A]">{idea.title}</div>
                  <div className="text-[11px] text-[#64748B] mt-1 line-clamp-1">{idea.summary}</div>
                  <div className="mt-2 flex items-center gap-1 text-[10px] text-[#2457A7]">
                    <span className="capitalize">{idea.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Macro Journey */}
          <div className="bg-white rounded-2xl border border-[#E5EAF0] p-6 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#2457A7]" />
              <h2 className="text-base font-bold text-[#14243A]">Active Journey</h2>
            </div>

            {journeys[0] && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-[#14243A]">{journeys[0].title}</div>
                <div className="text-[11px] text-[#2457A7] font-medium">{journeys[0].currentPhase}</div>
                <div className="w-full h-1.5 bg-[#E5EAF0] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#2457A7] rounded-full"
                    style={{ width: `${journeys[0].overallProgress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-[#64748B] pt-1 leading-relaxed">
                  {journeys[0].narrative}
                </p>
              </div>
            )}

            <Link
              href="/app/journeys"
              className="text-xs font-semibold text-[#2457A7] hover:underline flex items-center gap-1"
            >
              <span>Explore All Journeys</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
