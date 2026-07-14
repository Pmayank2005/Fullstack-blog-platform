import { Link, Outlet } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* ── Decorative Background Orbs ──────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-30%] left-[-18%] w-[700px] h-[700px] rounded-full opacity-70 blur-[150px]"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.20), transparent 70%)',
            animation: 'ambientDrift1 18s ease-in-out infinite',
          }} />
        <div className="absolute bottom-[-30%] right-[-18%] w-[600px] h-[600px] rounded-full opacity-60 blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(103,232,249,0.14), transparent 70%)',
            animation: 'ambientDrift2 22s ease-in-out infinite',
          }} />
        <div className="absolute top-[50%] left-[60%] w-[350px] h-[350px] rounded-full opacity-40 blur-[110px]"
          style={{
            background: 'radial-gradient(circle, rgba(96,165,250,0.12), transparent 70%)',
            animation: 'ambientDrift1 25s ease-in-out infinite reverse',
          }} />
        <div className="absolute top-[20%] right-[30%] w-[250px] h-[250px] rounded-full opacity-30 blur-[100px]"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)',
            animation: 'ambientDrift2 30s ease-in-out infinite reverse',
          }} />
      </div>

      {/* ── Brand Header ───────────────────────── */}
      <Link to="/" className="flex items-center gap-3 mb-8 animate-fade-in relative z-10">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
            boxShadow: '0 8px 36px rgba(59,130,246,0.35), inset 0 1px 0 rgba(255,255,255,0.20)',
          }}>
          <BookOpen className="w-6 h-6 text-white" />
        </div>
        <span className="text-2xl font-heading font-bold bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#67E8F9] bg-clip-text text-transparent"
          style={{ letterSpacing: '-0.02em' }}>
          BlogHub
        </span>
      </Link>

      {/* ── Auth Card Container ────────────────── */}
      <div className="w-full max-w-md animate-blur-in relative z-10">
        <Outlet />
      </div>
    </div>
  );
}
