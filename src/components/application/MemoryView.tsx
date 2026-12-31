import React, { useState } from 'react';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { MemoryAnchor } from '../../types/index.ts';
import { Bookmark, Plus, Tag, History, X } from 'lucide-react';

export function MemoryView() {
  const { memories, addMemory } = useAppData();
  const [showAddModal, setShowAddModal] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<MemoryAnchor['category']>('Formative Experience');
  const [emotionalResonance, setEmotionalResonance] = useState<MemoryAnchor['emotionalResonance']>('Deep');
  const [year, setYear] = useState('2025');
  const [tagsInput, setTagsInput] = useState('Identity, Origin');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    addMemory({
      title: title.trim(),
      description: description.trim(),
      category,
      emotionalResonance,
      year,
      tags,
    });

    setTitle('');
    setDescription('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <Bookmark className="w-4 h-4" />
            <span>Identity Anchors</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Personal Memory Bank</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Curate formative turning points and realizations that ground your Second Self's long-term perspectives.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 text-xs font-semibold text-white bg-[#2457A7] rounded-lg hover:bg-[#1b4382] transition-colors flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add Anchor</span>
        </button>
      </div>

      {/* Memory Anchors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {memories.map((m) => (
          <div
            key={m.id}
            className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-4 hover:border-[#2457A7]/40 transition-colors"
          >
            <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-3 text-xs">
              <span className="font-semibold text-[#2457A7] bg-[#EAF3FF] px-2 py-0.5 rounded">
                {m.category}
              </span>
              <div className="flex items-center gap-2 text-[#64748B]">
                <span className="font-mono">{m.year}</span>
                <span>·</span>
                <span className="font-medium text-[#14243A]">{m.emotionalResonance} Resonance</span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-[#14243A]">{m.title}</h3>
            <p className="text-xs text-[#64748B] leading-relaxed">{m.description}</p>

            <div className="pt-3 border-t border-[#E5EAF0] flex flex-wrap items-center gap-1.5">
              {m.tags.map((t) => (
                <span key={t} className="text-[10px] text-[#64748B] px-2 py-0.5 rounded bg-[#F7F9FC] border border-[#E5EAF0]">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Add Memory Anchor */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 border border-[#E5EAF0]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF0]">
              <h3 className="text-lg font-bold text-[#14243A]">Create Identity Anchor</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-[#64748B] hover:text-[#14243A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Anchor Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Pivotal Realization at Dawn"
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7]"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-[#14243A] mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full px-2 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  >
                    <option value="Formative Experience">Formative Experience</option>
                    <option value="Epiphany">Epiphany</option>
                    <option value="Relationship">Relationship</option>
                    <option value="Milestone">Milestone</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#14243A] mb-1">Resonance</label>
                  <select
                    value={emotionalResonance}
                    onChange={(e) => setEmotionalResonance(e.target.value as any)}
                    className="w-full px-2 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  >
                    <option value="High">High</option>
                    <option value="Deep">Deep</option>
                    <option value="Transformative">Transformative</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-[#14243A] mb-1">Year</label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full px-2 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Description *</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Why was this moment significant? What changed in your worldview?"
                  className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  required
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Tags (comma separated)</label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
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
                  Save Anchor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
