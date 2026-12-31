import React, { useState } from 'react';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { Thought } from '../../types/index.ts';
import { Layers, Plus, Tag, Calendar, X } from 'lucide-react';

export function ThoughtsView() {
  const { thoughts, addThought } = useAppData();
  const [selectedDepth, setSelectedDepth] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [theme, setTheme] = useState('Philosophy & Mind');
  const [depth, setDepth] = useState<Thought['depth']>('Reflection');
  const [tagsInput, setTagsInput] = useState('Selfhood, Agency');

  const depths = ['All', 'Observation', 'Reflection', 'Core Conviction'];

  const filteredThoughts =
    selectedDepth === 'All' ? thoughts : thoughts.filter((t) => t.depth === selectedDepth);

  const handleCreateThought = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    addThought({
      title: title.trim(),
      content: content.trim(),
      theme: theme.trim(),
      tags,
      depth,
    });

    setTitle('');
    setContent('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <Layers className="w-4 h-4" />
            <span>Contemplation & Perspectives</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Thoughts & Views</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            A sanctuary for unstructured insights, philosophical convictions, and evolving mental models.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 text-xs font-semibold text-white bg-[#2457A7] rounded-lg hover:bg-[#1b4382] transition-colors flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Record Thought</span>
        </button>
      </div>

      {/* Depth Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {depths.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setSelectedDepth(d)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors ${
              selectedDepth === d
                ? 'bg-[#2457A7] text-white shadow-xs'
                : 'bg-white border border-[#E5EAF0] text-[#64748B] hover:text-[#14243A]'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Thoughts Feed */}
      <div className="space-y-6">
        {filteredThoughts.map((th) => (
          <article
            key={th.id}
            className="bg-white p-8 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-4 hover:border-[#2457A7]/30 transition-colors"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5EAF0] pb-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[#2457A7] bg-[#EAF3FF] px-2 py-0.5 rounded">
                  {th.theme}
                </span>
                <span className="text-[#64748B]">·</span>
                <span className="font-medium text-[#14243A]">{th.depth}</span>
              </div>
              <span className="text-[#64748B] font-mono text-[11px]">{th.date}</span>
            </div>

            <h2 className="text-xl font-bold text-[#14243A]">{th.title}</h2>
            <div className="text-sm text-[#14243A]/90 leading-relaxed space-y-2 whitespace-pre-line">
              {th.content}
            </div>

            <div className="pt-3 border-t border-[#E5EAF0] flex flex-wrap items-center gap-2">
              {th.tags.map((tag) => (
                <span key={tag} className="text-[10px] text-[#64748B] px-2 py-0.5 rounded bg-[#F7F9FC] border border-[#E5EAF0]">
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      {/* Modal: Record Thought */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 border border-[#E5EAF0]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF0]">
              <h3 className="text-lg font-bold text-[#14243A]">Record Thought</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-[#64748B] hover:text-[#14243A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateThought} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Cognitive Resonance and Pacing"
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#14243A] mb-1">Theme</label>
                  <input
                    type="text"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    placeholder="e.g. Philosophy"
                    className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#14243A] mb-1">Depth</label>
                  <select
                    value={depth}
                    onChange={(e) => setDepth(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  >
                    <option value="Observation">Observation</option>
                    <option value="Reflection">Reflection</option>
                    <option value="Core Conviction">Core Conviction</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Thought Content *</label>
                <textarea
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Articulate your thought with full nuance..."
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
                  Save Thought
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
