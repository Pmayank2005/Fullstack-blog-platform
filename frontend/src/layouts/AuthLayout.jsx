import { Outlet } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* ── Decorative Background Orbs ──────────── */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-brand-600/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-brand-500/6 blur-3xl pointer-events-none" />

      {/* ── Brand Header ───────────────────────── */}
      <div className="flex items-center gap-3 mb-8 animate-fade-in">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-600/30">
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-heading font-bold bg-gradient-to-r from-brand-500 to-brand-400 bg-clip-text text-transparent">
          BlogHub
        </span>
      </div>

      {/* ── Auth Card Container ────────────────── */}
      <div className="w-full max-w-md animate-fade-in relative z-10">
        <Outlet />
      </div>
    </div>
  );
}
