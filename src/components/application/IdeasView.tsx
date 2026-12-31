import React, { useState } from 'react';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { Idea } from '../../types/index.ts';
import { Sparkles, Plus, Tag, ArrowRight, X } from 'lucide-react';

export function IdeasView() {
  const { ideas, addIdea } = useAppData();
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [tagsInput, setTagsInput] = useState('Cognition, Innovation');
  const [status, setStatus] = useState<Idea['status']>('raw');

  const filteredIdeas =
    filterStatus === 'all' ? ideas : ideas.filter((i) => i.status === filterStatus);

  const handleCreateIdea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    addIdea({
      title: title.trim(),
      summary: summary.trim(),
      tags,
      status,
    });

    setTitle('');
    setSummary('');
    setShowAddModal(false);
  };

  const getStatusColor = (st: Idea['status']) => {
    switch (st) {
      case 'raw':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'exploring':
        return 'bg-blue-50 text-[#2457A7] border-blue-200';
      case 'crystallized':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'integrated':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Incubation Space</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Ideas Incubator</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Capture nascent sparks and evolve them through exploration into crystallized frameworks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 text-xs font-semibold text-white bg-[#2457A7] rounded-lg hover:bg-[#1b4382] transition-colors flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Capture Idea</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {['all', 'raw', 'exploring', 'crystallized', 'integrated'].map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilterStatus(st)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-lg capitalize transition-colors ${
              filterStatus === st
                ? 'bg-[#2457A7] text-white shadow-xs'
                : 'bg-white border border-[#E5EAF0] text-[#64748B] hover:text-[#14243A]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Ideas Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredIdeas.map((idea) => (
          <div
            key={idea.id}
            className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col justify-between hover:border-[#2457A7]/40 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border ${getStatusColor(
                    idea.status
                  )}`}
                >
                  {idea.status}
                </span>
                <span className="text-[11px] text-[#64748B] font-mono">{idea.createdAt}</span>
              </div>

              <h3 className="text-base font-bold text-[#14243A]">{idea.title}</h3>
              <p className="text-xs text-[#64748B] leading-relaxed">{idea.summary}</p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#E5EAF0] flex flex-wrap items-center gap-1.5">
              {idea.tags.map((t) => (
                <span key={t} className="text-[10px] px-2 py-0.5 bg-[#F7F9FC] text-[#64748B] rounded border border-[#E5EAF0]">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Modal: Capture Idea */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-4 border border-[#E5EAF0]">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5EAF0]">
              <h3 className="text-lg font-bold text-[#14243A]">Capture New Idea</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 text-[#64748B] hover:text-[#14243A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateIdea} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Concept Name *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Memory Clustering by Values"
                  className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7]"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-[#14243A] mb-1">Summary / Hypothesis</label>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="What is the essence of this spark?"
                  className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  required
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-[#14243A] mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-xs text-[#14243A]"
                  >
                    <option value="raw">Raw</option>
                    <option value="exploring">Exploring</option>
                    <option value="crystallized">Crystallized</option>
                    <option value="integrated">Integrated</option>
                  </select>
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
                  Save Idea
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
