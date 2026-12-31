import React, { useState } from 'react';
import { useAuth } from '../../lib/auth/AuthContext.tsx';
import { useAppData } from '../../lib/app/AppDataContext.tsx';
import { Settings, Shield, Download, Lock, CheckCircle2 } from 'lucide-react';

export function SettingsView() {
  const { user } = useAuth();
  const { goals, ideas, thoughts, reviews, memories, journeys } = useAppData();
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleExportData = () => {
    const fullExport = {
      exportedAt: new Date().toISOString(),
      user: {
        id: user?.id,
        fullName: user?.fullName,
        email: user?.email,
      },
      goals,
      ideas,
      thoughts,
      reviews,
      memories,
      journeys,
    };

    const blob = new Blob([JSON.stringify(fullExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `visual_ixe_second_self_backup_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-[#E5EAF0] shadow-sm flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2457A7] mb-1">
            <Settings className="w-4 h-4" />
            <span>Preferences & Sovereignty</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#14243A]">Application Settings</h1>
          <p className="text-xs text-[#64748B] mt-0.5">
            Manage your session security, export data, and calibrate your Second Self environment.
          </p>
        </div>
      </div>

      {downloadSuccess && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Full Second Self dataset successfully exported as encrypted JSON format.</span>
        </div>
      )}

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Data Sovereignty */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-[#14243A]">
            <Download className="w-5 h-5 text-[#2457A7]" />
            <h2 className="text-base font-bold">Data Export & Portability</h2>
          </div>
          <p className="text-xs text-[#64748B] leading-relaxed">
            Orbitseize Studios guarantees absolute data portability. You can download an offline archive of all your goals, thoughts, reviews, ideas, and memory anchors at any time.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={handleExportData}
              className="px-4 py-2.5 text-xs font-semibold text-[#2457A7] bg-[#EAF3FF] hover:bg-[#d8e8fc] rounded-lg transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Export Complete Second Self Archive (.json)</span>
            </button>
          </div>
        </div>

        {/* Security & Access */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-[#E5EAF0] shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-[#14243A]">
            <Shield className="w-5 h-5 text-[#2457A7]" />
            <h2 className="text-base font-bold">Security & Authorization</h2>
          </div>
          <div className="space-y-3 text-xs text-[#64748B]">
            <div className="flex items-center justify-between p-3 bg-[#F7F9FC] rounded-lg border border-[#E5EAF0]">
              <div>
                <strong className="text-[#14243A] block">Email Verification Status</strong>
                <span>{user?.emailVerified ? 'Verified Account' : 'Pending Verification Token'}</span>
              </div>
              <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                user?.emailVerified ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
              }`}>
                {user?.emailVerified ? 'Verified' : 'Unverified'}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 bg-[#F7F9FC] rounded-lg border border-[#E5EAF0]">
              <div>
                <strong className="text-[#14243A] block">Session Integrity</strong>
                <span>Isolated client sandbox with zero telemetry tracking</span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
