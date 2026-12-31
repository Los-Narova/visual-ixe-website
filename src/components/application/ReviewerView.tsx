import React, { useState } from 'react';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { synthesizeReviewFeedback } from '../../lib/app/data-engine.ts';
import { CheckCircle2, Moon, Sparkles, Brain, Check } from 'lucide-react';

export function ReviewerView() {
  const { reviews, submitDailyReview } = useAppData();

  const [accomplishment, setAccomplishment] = useState('');
  const [tension, setTension] = useState('');
  const [observation, setObservation] = useState('');
  const [energyLevel, setEnergyLevel] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [submittedFeedback, setSubmittedFeedback] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accomplishment.trim()) return;

    const feedback = synthesizeReviewFeedback(accomplishment, tension, energyLevel);

    submitDailyReview({
      primaryAccomplishment: accomplishment.trim(),
      unresolvedTension: tension.trim(),
      mindfulObservation: observation.trim(),
      energyLevel,
      secondSelfObservation: feedback,
    });

    setSubmittedFeedback(feedback);
    setAccomplishment('');
    setTension('');
    setObservation('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <Moon className="w-4 h-4" />
            <span>Evening Sanctuary</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Daily Reviewer</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            A quiet ritual of closing the day, celebrating progress, and acknowledging honest friction.
          </p>
        </div>
      </div>

      {/* Main Review Form & Real-time Feedback */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white p-6 md:p-8 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-6">
          <h2 className="text-lg font-bold text-[#14243A]">Tonight's Guided Reflection</h2>

          {submittedFeedback && (
            <div className="p-5 bg-[#EAF3FF] rounded-xl border border-[#2457A7]/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2457A7] uppercase tracking-wider">
                <Brain className="w-4 h-4" />
                <span>Second Self Evening Synthesis</span>
              </div>
              <p className="text-sm text-[#14243A] leading-relaxed">"{submittedFeedback}"</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-xs">
            {/* Accomplishment */}
            <div>
              <label className="block font-semibold text-[#14243A] mb-1.5">
                01. What primary accomplishment advanced your authentic direction today? *
              </label>
              <textarea
                rows={3}
                value={accomplishment}
                onChange={(e) => setAccomplishment(e.target.value)}
                placeholder="Describe a breakthrough, a disciplined refusal of distraction, or a completed milestone..."
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-xl text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7] focus:bg-white transition-colors"
                required
              ></textarea>
            </div>

            {/* Unresolved Tension */}
            <div>
              <label className="block font-semibold text-[#14243A] mb-1.5">
                02. What unresolved tension, friction, or doubt did you encounter?
              </label>
              <textarea
                rows={2}
                value={tension}
                onChange={(e) => setTension(e.target.value)}
                placeholder="Acknowledge the tension without judgment. Your Second Self tracks these to reveal growth edges..."
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-xl text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7] focus:bg-white transition-colors"
              ></textarea>
            </div>

            {/* Mindful Observation */}
            <div>
              <label className="block font-semibold text-[#14243A] mb-1.5">
                03. One mindful observation or quiet realization from today
              </label>
              <input
                type="text"
                value={observation}
                onChange={(e) => setObservation(e.target.value)}
                placeholder="e.g. Focused morning solitude created a remarkably calm cognitive baseline."
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-xl text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7] focus:bg-white transition-colors"
              />
            </div>

            {/* Energy Index (1-5) */}
            <div>
              <label className="block font-semibold text-[#14243A] mb-2">
                Cognitive Vitality & Energy Rhythm (1 = Depleted, 5 = Peak Radiance)
              </label>
              <div className="flex items-center gap-3">
                {([1, 2, 3, 4, 5] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setEnergyLevel(lvl)}
                    className={`flex-1 py-2 rounded-lg font-bold text-xs transition-colors border ${
                      energyLevel === lvl
                        ? 'bg-[#2457A7] text-white border-[#2457A7]'
                        : 'bg-[#F7F9FC] text-[#64748B] border-[#E5EAF0] hover:bg-white'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#2457A7] rounded-xl hover:bg-[#1b4382] transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <span>Record Evening Reflection</span>
              <Check className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Previous Reviews Log */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-sm font-bold text-[#14243A]">Longitudinal Review History</h2>
          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r.id} className="bg-white p-5 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-2">
                  <span className="font-bold text-[#14243A]">{r.date}</span>
                  <span className="font-semibold text-[#2457A7]">Vitality: {r.energyLevel}/5</span>
                </div>
                <div>
                  <strong className="text-[#14243A]">Accomplishment:</strong>
                  <p className="text-[#64748B] mt-0.5">{r.primaryAccomplishment}</p>
                </div>
                {r.unresolvedTension && (
                  <div>
                    <strong className="text-amber-800">Tension:</strong>
                    <p className="text-[#64748B] mt-0.5">{r.unresolvedTension}</p>
                  </div>
                )}
                {r.secondSelfObservation && (
                  <div className="p-3 bg-[#F7F9FC] rounded-lg border border-[#E5EAF0] text-[11px] text-[#64748B] italic">
                    "{r.secondSelfObservation}"
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
