import React from 'react';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { evaluateJourneyHealth } from '../../lib/app/data-engine.ts';
import { Compass, CheckCircle2, ChevronRight, Clock } from 'lucide-react';

export function JourneysView() {
  const { journeys } = useAppData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <Compass className="w-4 h-4" />
            <span>Macro Trajectories</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Journeys & Life Chapters</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Step back from everyday tasks to review your multi-stage transformations spanning years.
          </p>
        </div>
      </div>

      {/* Journeys List */}
      <div className="space-y-6">
        {journeys.map((j) => {
          const health = evaluateJourneyHealth(j);
          return (
            <div
              key={j.id}
              className="bg-white p-6 md:p-8 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-6 hover:border-[#2457A7]/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-[#2457A7] bg-[#EAF3FF] px-2 py-0.5 rounded">
                      {health.phaseLabel}
                    </span>
                    <span className="text-xs text-[#64748B]">Last reflected: {j.lastReflectionDate}</span>
                  </div>
                  <h2 className="text-xl font-bold text-[#14243A]">{j.title}</h2>
                  <p className="text-xs text-[#2457A7] font-medium">Current Phase: {j.currentPhase}</p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-3xl font-bold font-mono text-[#2457A7]">{j.overallProgress}%</span>
                  <div className="text-[11px] text-[#64748B] mt-0.5">Overall Arc Progression</div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2457A7] rounded-full transition-all duration-300"
                  style={{ width: `${j.overallProgress}%` }}
                ></div>
              </div>

              <div className="p-4 bg-[#F7F9FC] rounded-xl border border-[#E5EAF0] text-xs text-[#14243A] leading-relaxed">
                <strong className="text-[#2457A7] block mb-1">Narrative Context:</strong>
                {j.narrative}
              </div>

              {/* Multi-stage indicators */}
              <div className="pt-2 border-t border-[#E5EAF0] grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
                {Array.from({ length: j.totalStages }).map((_, idx) => {
                  const stageNum = idx + 1;
                  const isDone = stageNum < j.currentStage;
                  const isCurrent = stageNum === j.currentStage;

                  return (
                    <div
                      key={stageNum}
                      className={`p-3 rounded-xl border text-xs ${
                        isCurrent
                          ? 'bg-[#EAF3FF] border-[#2457A7] text-[#14243A] font-semibold'
                          : isDone
                          ? 'bg-white border-[#E5EAF0] text-[#64748B]'
                          : 'bg-[#F7F9FC] border-[#E5EAF0] text-[#94A3B8]'
                      }`}
                    >
                      <div className="font-mono text-[10px] mb-1">STAGE 0{stageNum}</div>
                      <div>{isDone ? 'Completed' : isCurrent ? 'Active Focus' : 'Upcoming'}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
