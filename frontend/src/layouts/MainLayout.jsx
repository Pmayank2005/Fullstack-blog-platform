import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';

export function MainLayout() {
  return (
    <div className="min-h-screen text-[var(--color-text-primary)] relative overflow-hidden">
      {/* Ambient Glow Blobs — Animated for living background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-25%] left-[-12%] w-[700px] h-[700px] rounded-full opacity-60 blur-[150px]"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.16), transparent 70%)',
            animation: 'ambientDrift1 18s ease-in-out infinite',
          }} />
        <div className="absolute bottom-[-25%] right-[-12%] w-[600px] h-[600px] rounded-full opacity-55 blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(103,232,249,0.10), transparent 70%)',
            animation: 'ambientDrift2 22s ease-in-out infinite',
          }} />
        <div className="absolute top-[35%] right-[18%] w-[400px] h-[400px] rounded-full opacity-35 blur-[110px]"
          style={{
            background: 'radial-gradient(circle, rgba(96,165,250,0.08), transparent 70%)',
            animation: 'ambientDrift1 26s ease-in-out infinite reverse',
          }} />
        <div className="absolute top-[60%] left-[25%] w-[300px] h-[300px] rounded-full opacity-30 blur-[100px]"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.06), transparent 70%)',
            animation: 'ambientDrift2 30s ease-in-out infinite reverse',
          }} />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main className="max-w-screen-2xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
