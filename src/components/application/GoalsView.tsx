import React, { useState } from 'react';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { Goal } from '../../types/index.ts';
import { Target, Plus, CheckCircle, CheckCircle2, Circle, Calendar, Tag, ChevronDown, X } from 'lucide-react';

export function GoalsView() {
  const { goals, addGoal, toggleMilestone } = useAppData();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  // New goal form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Goal['category']>('Creative');
  const [targetDate, setTargetDate] = useState('2026-12-31');
  const [contextNote, setContextNote] = useState('');
  const [milestonesInput, setMilestonesInput] = useState('Define scope\nFirst prototype\nReview feedback');

  const categories = ['All', 'Personal', 'Career', 'Creative', 'Wellbeing', 'Philosophy'];

  const filteredGoals =
    selectedCategory === 'All' ? goals : goals.filter((g) => g.category === selectedCategory);

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const milestonesList = milestonesInput
      .split('\n')
      .map((m) => m.trim())
      .filter(Boolean)
      .map((m, idx) => ({ id: `m-${Date.now()}-${idx}`, title: m, completed: false }));

    addGoal({
      title: title.trim(),
      category,
      targetDate,
      progress: 0,
      status: 'active',
      milestones: milestonesList,
      contextNote: contextNote.trim(),
    });

    setTitle('');
    setContextNote('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <Target className="w-4 h-4" />
            <span>Trajectory & Ambition</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Goals & Milestones</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Structure your long-term ambitions into clear milestone arcs without artificial vanity metrics.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 text-xs font-semibold text-white bg-[#2457A7] rounded-lg hover:bg-[#1b4382] transition-colors flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Goal</span>
        </button>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              selectedCategory === cat
                ? 'bg-[#2457A7] text-white shadow-xs'
                : 'bg-white border border-[#E5EAF0] text-[#64748B] hover:text-[#14243A]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Goals List */}
      <div className="space-y-5">
        {filteredGoals.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-[#E5EAF0] space-y-3">
            <Target className="w-8 h-8 text-[#64748B] mx-auto" />
            <h3 className="text-sm font-bold text-[#14243A]">No goals in this category</h3>
            <p className="text-xs text-[#64748B]">Create your first goal to initiate tracking.</p>
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="text-xs font-semibold text-[#2457A7] hover:underline"
            >
              + Create Goal
            </button>
          </div>
        ) : (
          filteredGoals.map((goal) => (
            <div key={goal.id} className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold text-[#2457A7] bg-[#EAF3FF] px-2 py-0.5 rounded">
                      {goal.category}
                    </span>
                    <span className="text-xs text-[#64748B]">Target: {goal.targetDate}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#14243A]">{goal.title}</h3>
                  {goal.contextNote && (
                    <p className="text-xs text-[#64748B] italic">"{goal.contextNote}"</p>
                  )}
                </div>

                <div className="text-right shrink-0">
                  <div className="text-2xl font-bold font-mono text-[#2457A7]">{goal.progress}%</div>
                  <span className="text-[11px] text-[#64748B] uppercase font-semibold">
                    {goal.status}
                  </span>
                </div>
              </div>

              {/* Progress Track */}
              <div className="w-full h-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2457A7] rounded-full transition-all duration-300"
                  style={{ width: `${goal.progress}%` }}
                ></div>
              </div>

              {/* Milestones Checklist */}
              <div className="pt-2 border-t border-[#E5EAF0] space-y-2">
                <div className="text-xs font-semibold text-[#14243A] uppercase tracking-wider">
                  Milestones (Click to toggle)
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {goal.milestones.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggleMilestone(goal.id, m.id)}
                      className={`text-left p-2.5 rounded-lg border text-xs flex items-center gap-2.5 transition-colors ${
                        m.completed
                          ? 'bg-[#F7F9FC] border-[#E5EAF0] text-[#64748B] line-through'
                          : 'bg-white border-[#E5EAF0] text-[#14243A] hover:border-[#2457A7]'
                      }`}
                    >
                      {m.completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-[#64748B] shrink-0" />
                      )}
                      <span>{m.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal: New Goal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 border border-[#E5EAF0]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF0]">
              <h3 className="text-lg font-bold text-[#14243A]">Create New Goal</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-[#64748B] hover:text-[#14243A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateGoal} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Goal Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Master Deep Work Rituals"
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#14243A] mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  >
                    <option value="Personal">Personal</option>
                    <option value="Career">Career</option>
                    <option value="Creative">Creative</option>
                    <option value="Wellbeing">Wellbeing</option>
                    <option value="Philosophy">Philosophy</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#14243A] mb-1">Target Date</label>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#14243A] mb-1">
                  Milestones (one per line)
                </label>
                <textarea
                  rows={3}
                  value={milestonesInput}
                  onChange={(e) => setMilestonesInput(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-[#14243A] mb-1">
                  Alignment / Context Note (Optional)
                </label>
                <input
                  type="text"
                  value={contextNote}
                  onChange={(e) => setContextNote(e.target.value)}
                  placeholder="Why does this goal matter to your core self?"
                  className="w-full px-3.5 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium text-[#64748B] hover:bg-[#F7F9FC] rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#2457A7] rounded-lg hover:bg-[#1b4382]"
                >
                  Save Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
