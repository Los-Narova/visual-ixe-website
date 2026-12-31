import React, { useState } from 'react';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { Brain, Send, Sparkles, Compass, Shield } from 'lucide-react';

export function IntelligenceView() {
  const { user } = useAuth();
  const { dialogues, sendIntelligencePrompt, goals, memories, thoughts } = useAppData();
  const [input, setInput] = useState('');
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const suggestedInquiries = [
    'How should I prioritize my creative focus this week?',
    'Evaluate my active goals against my core convictions.',
    'What blind spots might I be ignoring in my current routine?',
  ];

  const handleSend = async (textToSend: string) => {
    const query = textToSend.trim();
    if (!query || isSynthesizing) return;
    setInput('');
    setIsSynthesizing(true);
    await sendIntelligencePrompt(query);
    setIsSynthesizing(false);
  };

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <Brain className="w-4 h-4" />
            <span>Second Self Dialogue</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Personal Intelligence</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Context-grounded contemplation engine synthesized from your goals, memories, and daily reflections.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#64748B]">
          <span className="flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-600" />
            <span>Private Sandbox</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#2457A7]" />
            <span>Active Anchors: {memories.length + goals.length}</span>
          </span>
        </div>
      </div>

      {/* Suggested Inquiries */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[#14243A]">Suggested:</span>
        {suggestedInquiries.map((q, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSend(q)}
            className="text-xs px-3 py-1.5 rounded-lg bg-white border border-[#E5EAF0] text-[#64748B] hover:text-[#2457A7] hover:border-[#2457A7] transition-colors"
          >
            "{q}"
          </button>
        ))}
      </div>

      {/* Dialogue Thread */}
      <div className="bg-white rounded-2xl border border-[#E5EAF0] p-6 shadow-sm min-h-[420px] flex flex-col justify-between space-y-6">
        <div className="space-y-5 overflow-y-auto max-h-[500px] pr-2">
          {dialogues.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-2xl rounded-2xl p-5 text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-[#F7F9FC] border border-[#E5EAF0] text-[#14243A] rounded-tr-none'
                    : 'bg-[#EAF3FF]/80 border border-[#2457A7]/20 text-[#14243A] rounded-tl-none shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] mb-2 font-semibold">
                  <span className={msg.sender === 'user' ? 'text-[#64748B]' : 'text-[#2457A7]'}>
                    {msg.sender === 'user' ? user?.fullName || 'You' : 'Second Self'}
                  </span>
                  <span className="text-[#64748B] font-mono text-[10px] ml-4">{msg.timestamp}</span>
                </div>
                <p>{msg.text}</p>

                {msg.contextPillars && (
                  <div className="mt-3 pt-2.5 border-t border-[#2457A7]/20 flex flex-wrap items-center gap-1.5 text-[10px] text-[#64748B]">
                    <span className="font-semibold text-[#2457A7]">Grounded In:</span>
                    {msg.contextPillars.map((p) => (
                      <span key={p} className="px-2 py-0.5 rounded bg-white border border-[#2457A7]/20 text-[#14243A]">
                        {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isSynthesizing && (
            <div className="flex items-center gap-2 text-xs text-[#2457A7] italic p-3 bg-[#EAF3FF] rounded-lg w-fit">
              <Brain className="w-4 h-4 animate-pulse" />
              <span>Synthesizing personal context and past reflections...</span>
            </div>
          )}
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="pt-4 border-t border-[#E5EAF0] flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Explore an intention, question a dilemma, or seek grounded perspective..."
            className="flex-1 px-4 py-3 bg-[#F7F9FC] border border-[#E5EAF0] rounded-xl text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7] focus:bg-white transition-colors"
          />
          <button
            type="submit"
            disabled={!input.trim() || isSynthesizing}
            className="px-5 py-3 text-sm font-semibold text-white bg-[#2457A7] rounded-xl hover:bg-[#1b4382] disabled:opacity-50 transition-colors flex items-center gap-2 shrink-0 shadow-sm"
          >
            <span>Inquire</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
