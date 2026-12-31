import React, { useState } from 'react';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { Calendar, Plus, CheckCircle2, Circle, Clock, Tag } from 'lucide-react';

export function PlannerView() {
  const { plans, togglePlanItem, addPlanItem } = useAppData();
  const [title, setTitle] = useState('');
  const [timeBlock, setTimeBlock] = useState('10:00 - 11:30');
  const [day, setDay] = useState('Today');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('high');
  const [moduleAlignment, setModuleAlignment] = useState('Intelligence / Goals');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addPlanItem({
      day,
      timeBlock,
      title: title.trim(),
      priority,
      moduleAlignment,
    });

    setTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <Calendar className="w-4 h-4" />
            <span>Intentional Rhythms</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Planner</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Structure your day into deliberate deep work focus blocks rather than reactive to-do lists.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Plans List */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-3">
            <h2 className="text-sm font-bold text-[#14243A]">Focus Blocks & Scheduled Intentions</h2>
            <span className="text-xs text-[#64748B]">
              {plans.filter((p) => p.completed).length} of {plans.length} Completed
            </span>
          </div>

          <div className="space-y-3">
            {plans.map((p) => (
              <div
                key={p.id}
                className={`p-4 rounded-xl border flex items-center justify-between gap-4 transition-colors ${
                  p.completed
                    ? 'bg-[#F7F9FC] border-[#E5EAF0] opacity-75'
                    : 'bg-white border-[#E5EAF0] hover:border-[#2457A7]/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => togglePlanItem(p.id)}
                    className="text-[#64748B] hover:text-[#2457A7] transition-colors"
                  >
                    {p.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                  <div>
                    <div
                      className={`text-sm font-semibold ${
                        p.completed ? 'text-[#64748B] line-through' : 'text-[#14243A]'
                      }`}
                    >
                      {p.title}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-[#64748B] mt-0.5">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{p.timeBlock}</span>
                      </span>
                      <span>·</span>
                      <span className="text-[#2457A7] font-medium">{p.moduleAlignment}</span>
                    </div>
                  </div>
                </div>

                <span
                  className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded border ${
                    p.priority === 'high'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : p.priority === 'medium'
                      ? 'bg-blue-50 text-[#2457A7] border-blue-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {p.priority}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Add Focus Block Sidebar */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-[#14243A]">Schedule Focus Block</h2>
          <form onSubmit={handleAdd} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-[#14243A] mb-1">Focus Intention *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Synthesis of Goal Invariants"
                className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A] focus:outline-none focus:border-[#2457A7]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Time Block</label>
                <input
                  type="text"
                  value={timeBlock}
                  onChange={(e) => setTimeBlock(e.target.value)}
                  placeholder="09:00 - 11:00"
                  className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                >
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-[#14243A] mb-1">Module Alignment</label>
              <input
                type="text"
                value={moduleAlignment}
                onChange={(e) => setModuleAlignment(e.target.value)}
                placeholder="e.g. Memory / Goals"
                className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#2457A7] rounded-lg hover:bg-[#1b4382] transition-colors"
            >
              Add Focus Block
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
