import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { LogOut, PenSquare, BookOpen, Moon, Sun, LayoutDashboard } from 'lucide-react';
import Avatar from './ui/Avatar';
import toast from 'react-hot-toast';

export function Navbar() {
  const { user, logout } = useAuth();
  const { toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const isAdmin = user?.role === 'ADMIN';

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 glass-navbar"
      style={{
        margin: '0',
        borderRadius: '0',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
      <div className="max-w-screen-2xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ── Brand Logo ──────────────────────────── */}
          <Link
            to="/posts"
            className="flex items-center gap-2.5 group"
            style={{ transition: 'all 0.3s ease' }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{
                background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
                boxShadow: '0 4px 20px rgba(59,130,246,0.30), inset 0 1px 0 rgba(255,255,255,0.18)',
              }}>
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-heading font-bold bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#67E8F9] bg-clip-text text-transparent"
              style={{ letterSpacing: '-0.02em' }}>
              BlogHub
            </span>
          </Link>

          {/* ── Right Section ──────────────────────── */}
          <div className="flex items-center gap-2.5">
            {/* Create Post Button */}
            <Link
              to="/posts/create"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl text-white transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
                boxShadow: '0 4px 20px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.18)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 6px 28px rgba(59,130,246,0.40), inset 0 1px 0 rgba(255,255,255,0.22)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.18)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <PenSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Write</span>
            </Link>

            {/* Admin Dashboard Link */}
            {isAdmin && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl text-white transition-all duration-300"
                style={{
                  background: 'linear-gradient(135deg, #3B82F6, #67E8F9)',
                  boxShadow: '0 4px 20px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.18)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 6px 28px rgba(59,130,246,0.40), inset 0 1px 0 rgba(255,255,255,0.22)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.18)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}

            {/* Divider */}
            <div className="h-6 mx-1" style={{ width: '1px', background: 'rgba(255,255,255,0.08)' }} />

            {/* User Info */}
            <div className="flex items-center gap-2.5">
              <Avatar username={user?.username} size="sm" />
              <span className="text-sm font-medium text-text-secondary-theme hidden sm:block max-w-[120px] truncate"
                style={{ letterSpacing: '-0.01em' }}>
                {user?.username}
              </span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-text-secondary-theme transition-all duration-300 cursor-pointer focus-ring"
              style={{
                background: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(59,130,246,0.10)';
                e.currentTarget.style.color = '#3B82F6';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              aria-label="Toggle theme"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="p-2.5 rounded-xl text-text-secondary-theme transition-all duration-300 cursor-pointer focus-ring"
              style={{
                background: 'transparent',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(239,68,68,0.10)';
                e.currentTarget.style.color = '#f87171';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
              aria-label="Logout"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
