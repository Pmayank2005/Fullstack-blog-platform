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
    <nav className="sticky top-0 z-50 glass-navbar border-b">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* ── Brand Logo ──────────────────────────── */}
          <Link
            to="/posts"
            className="flex items-center gap-2.5 group hover-float"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/30 transition-shadow duration-300">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-heading font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              BlogHub
            </span>
          </Link>

          {/* ── Right Section ──────────────────────── */}
          <div className="flex items-center gap-3">
            {/* Create Post Button */}
            <Link
              to="/posts/create"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 hover-float"
            >
              <PenSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Write</span>
            </Link>

            {/* Admin Dashboard Link */}
            {isAdmin && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-gradient-to-r from-primary to-accent hover:brightness-110 text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 hover-float"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}

            {/* User Info */}
            <div className="flex items-center gap-3 pl-3 border-l border-border-theme">
              <Avatar username={user?.username} size="sm" />
              <span className="text-sm font-medium text-text-secondary-theme hidden sm:block max-w-[120px] truncate">
                {user?.username}
              </span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-text-secondary-theme hover:text-primary hover:bg-primary/10 transition-all duration-200 cursor-pointer focus-ring"
              aria-label="Toggle theme"
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="p-2.5 rounded-xl text-text-secondary-theme hover:text-red-400 hover:bg-red-500/10 transition-all duration-200 cursor-pointer focus-ring"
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
