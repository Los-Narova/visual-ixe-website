import React, { useState } from 'react';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { User, CheckCircle2, Shield, Save } from 'lucide-react';

export function ProfileView() {
  const { user, updateProfile } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [focusArea, setFocusArea] = useState(user?.focusArea || '');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim(),
      bio: bio.trim(),
      focusArea: focusArea.trim(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <User className="w-4 h-4" />
            <span>Identity Dimensions</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Personal Profile & Context</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Configure how your Second Self understands your core focus and background.
          </p>
        </div>
      </div>

      {saved && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Profile configuration saved and synchronized with Second Self.</span>
        </div>
      )}

      {/* Form */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-6">
        <form onSubmit={handleSave} className="space-y-5 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-[#14243A] mb-1.5">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7] focus:bg-white"
                required
              />
            </div>
            <div>
              <label className="block font-semibold text-[#14243A] mb-1.5">Email (Primary Account)</label>
              <input
                type="text"
                value={user?.email || ''}
                disabled
                className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-sm text-[#64748B] cursor-not-allowed"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#14243A] mb-1.5">Active Focus Area</label>
            <input
              type="text"
              value={focusArea}
              onChange={(e) => setFocusArea(e.target.value)}
              placeholder="e.g. Synthesis of AI Counterparts & Digital Agency"
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7] focus:bg-white"
            />
            <p className="text-[11px] text-[#64748B] mt-1">
              Your Second Self uses this to filter relevance during daily reviewer and intelligence dialogues.
            </p>
          </div>

          <div>
            <label className="block font-semibold text-[#14243A] mb-1.5">Identity Narrative / Bio</label>
            <textarea
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Describe your fundamental worldview and creative principles..."
              className="w-full px-3.5 py-2.5 bg-[#F7F9FC] border border-[#E5EAF0] rounded-lg text-sm text-[#14243A] focus:outline-none focus:border-[#2457A7] focus:bg-white"
            ></textarea>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#2457A7] rounded-lg hover:bg-[#1b4382] transition-colors flex items-center gap-2 shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>Save Profile Context</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
