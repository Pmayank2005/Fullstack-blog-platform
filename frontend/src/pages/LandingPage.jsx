import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import {
  BookOpen,
  Moon,
  Sun,
  PenSquare,
  Users,
  Shield,
  Sparkles,
  ArrowRight,
  Zap,
  MessageCircle,
  Globe,
  ChevronRight,
} from 'lucide-react';

export function LandingPage() {
  const { toggleTheme, isDark } = useTheme();
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: PenSquare,
      title: 'Rich Markdown Editor',
      description:
        'Write beautifully formatted posts with our powerful markdown editor featuring live preview and syntax highlighting.',
      gradient: 'from-[#3B82F6] to-[#60A5FA]',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description:
        'Connect with fellow writers, engage through comments, and build your audience in a vibrant community.',
      gradient: 'from-[#60A5FA] to-[#67E8F9]',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description:
        'Enterprise-grade security with JWT authentication, role-based access control, and encrypted data at rest.',
      gradient: 'from-[#10B981] to-[#34D399]',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description:
        'Built on modern tech stack with React, Node.js, and PostgreSQL for blazing fast performance at any scale.',
      gradient: 'from-[#F59E0B] to-[#FBBF24]',
    },
    {
      icon: MessageCircle,
      title: 'Real-time Comments',
      description:
        'Engage in meaningful discussions with a nested comment system that keeps conversations organized.',
      gradient: 'from-[#EC4899] to-[#F472B6]',
    },
    {
      icon: Globe,
      title: 'Open Platform',
      description:
        'Share your knowledge with the world. Every post is discoverable, shareable, and built for the open web.',
      gradient: 'from-[#06B6D4] to-[#67E8F9]',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Active Writers' },
    { value: '50K+', label: 'Published Posts' },
    { value: '200K+', label: 'Monthly Readers' },
    { value: '99.9%', label: 'Uptime' },
  ];

  return (
    <div className="min-h-screen text-[var(--color-text-primary)] relative overflow-hidden">
      {/* ── Background Decorations ───────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-30%] left-[-15%] w-[700px] h-[700px] rounded-full opacity-70 blur-[150px]"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.18), transparent 70%)',
            animation: 'ambientDrift1 18s ease-in-out infinite',
          }} />
        <div className="absolute bottom-[-30%] right-[-15%] w-[600px] h-[600px] rounded-full opacity-60 blur-[130px]"
          style={{
            background: 'radial-gradient(circle, rgba(103,232,249,0.12), transparent 70%)',
            animation: 'ambientDrift2 22s ease-in-out infinite',
          }} />
        <div className="absolute top-[40%] right-[20%] w-[400px] h-[400px] rounded-full opacity-40 blur-[110px]"
          style={{
            background: 'radial-gradient(circle, rgba(96,165,250,0.10), transparent 70%)',
            animation: 'ambientDrift1 26s ease-in-out infinite reverse',
          }} />
        <div className="absolute top-[20%] left-[50%] w-[300px] h-[300px] rounded-full opacity-30 blur-[100px]"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.08), transparent 70%)',
            animation: 'ambientDrift2 30s ease-in-out infinite reverse',
          }} />
      </div>

      {/* ── Top Navbar ───────────────────────────── */}
      <nav className="sticky top-0 z-50 glass-navbar border-b border-[rgba(255,255,255,0.08)]" id="landing-navbar">
        <div className="max-w-screen-2xl mx-auto w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Brand Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group hover-float"
              id="landing-logo"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#60A5FA] flex items-center justify-center shadow-lg transition-shadow duration-300"
                style={{ boxShadow: '0 4px 16px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.15)' }}>
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-heading font-bold bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#67E8F9] bg-clip-text text-transparent">
                BlogHub
              </span>
            </Link>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl text-[var(--color-text-secondary)] hover:text-[#3B82F6] transition-all duration-200 cursor-pointer focus-ring"
                style={{ background: 'transparent' }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(59,130,246,0.08)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                aria-label="Toggle theme"
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                id="landing-theme-toggle"
              >
                {isDark ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>

              {isAuthenticated ? (
                /* Already logged in — go to dashboard */
                <Link
                  to="/posts"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl text-white transition-all duration-300 hover-float"
                  style={{
                    background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
                    boxShadow: '0 4px 16px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.15)',
                  }}
                  id="landing-go-to-posts"
                >
                  Go to Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <>
                  {/* Login Button */}
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border text-[var(--color-text-primary)] hover:text-[#3B82F6] transition-all duration-300"
                    style={{
                      borderColor: 'rgba(255,255,255,0.12)',
                      background: 'rgba(255,255,255,0.04)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(59,130,246,0.35)';
                      e.currentTarget.style.background = 'rgba(59,130,246,0.06)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    }}
                    id="landing-login-btn"
                  >
                    Log In
                  </Link>

                  {/* Sign Up Button */}
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl text-white transition-all duration-300 hover-float"
                    style={{
                      background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
                      boxShadow: '0 4px 16px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.15)',
                    }}
                    id="landing-signup-btn"
                  >
                    Sign Up
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ─────────────────────────── */}
      <section className="relative z-10 pt-24 pb-20 px-4 sm:px-6 lg:px-8" id="hero-section">
        <div className="w-full max-w-screen-2xl mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm text-[var(--color-text-secondary)] mb-10"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.10)',
              backdropFilter: 'blur(16px)',
            }}>
            <Sparkles className="w-4 h-4 text-[#3B82F6]" />
            <span>The modern blogging platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-extrabold leading-tight mb-8">
            <span className="text-[var(--color-text-primary)]">Where Ideas </span>
            <span className="bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-[#67E8F9] bg-clip-text text-transparent">
              Come Alive
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-12 leading-relaxed">
            Write, share, and discover stories that matter. BlogHub gives you a
            premium, distraction-free writing experience with a powerful
            community of passionate readers and writers.
          </p>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────── */}
      <section className="relative z-10 py-12 px-4 sm:px-6 lg:px-8" id="stats-section">
        <div className="w-full max-w-screen-2xl mx-auto">
          <div className="glass-card rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 animate-slide-up"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.15), 0 0 0 0.5px rgba(255,255,255,0.03), inset 0 1px 0 rgba(255,255,255,0.06)',
            }}>
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-3xl sm:text-4xl font-heading font-extrabold bg-gradient-to-r from-[#3B82F6] to-[#67E8F9] bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="text-sm text-[var(--color-text-secondary)] mt-1 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Grid ────────────────────────── */}
      <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8" id="features-section">
        <div className="w-full max-w-screen-2xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-[var(--color-text-primary)]">
              Everything You Need to{' '}
              <span className="bg-gradient-to-r from-[#3B82F6] to-[#67E8F9] bg-clip-text text-transparent">
                Create
              </span>
            </h2>
            <p className="text-[var(--color-text-secondary)] max-w-xl mx-auto text-lg">
              A beautifully crafted platform packed with tools to help you write,
              publish, and grow your audience.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="glass-card rounded-2xl p-7 group animate-slide-up cursor-default"
                style={{ animationDelay: `${idx * 80}ms` }}
                id={`feature-card-${idx}`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  style={{ boxShadow: '0 4px 16px rgba(59,130,246,0.15), inset 0 1px 0 rgba(255,255,255,0.15)' }}
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-heading font-semibold text-[var(--color-text-primary)] mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA Section ───────────────────── */}
      <section className="relative z-10 py-20 px-4 sm:px-6 lg:px-8" id="cta-section">
        <div className="w-full max-w-screen-2xl mx-auto text-center animate-fade-in">
          <div className="glass-panel rounded-3xl p-10 sm:p-14"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.15), 0 0 0 0.5px rgba(255,255,255,0.03), inset 0 1px 0 rgba(255,255,255,0.06)',
            }}>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-[var(--color-text-primary)]">
              Ready to Start Writing?
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg mb-8 max-w-lg mx-auto">
              Join thousands of creators who are already sharing their ideas on
              BlogHub. It only takes a minute to get started.
            </p>
            {isAuthenticated ? (
              <Link
                to="/posts/create"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold rounded-2xl text-white transition-all duration-300 hover-float"
                style={{
                  background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
                  boxShadow: '0 8px 32px rgba(59,130,246,0.3), inset 0 1px 0 rgba(255,255,255,0.15)',
                }}
                id="cta-write-btn"
              >
                <PenSquare className="w-5 h-5" />
                Create Your First Post
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <Link
                to="/register"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-base font-semibold rounded-2xl text-white transition-all duration-300 hover-float"
                style={{
                  background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
                  boxShadow: '0 8px 32px rgba(59,130,246,0.3), inset 0 1px 0 rgba(255,255,255,0.15)',
                }}
                id="cta-signup-btn"
              >
                Create Your Free Account
                <ArrowRight className="w-5 h-5" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────── */}
      <footer className="relative z-10 py-8 px-4 sm:px-6 lg:px-8" id="landing-footer"
        style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#60A5FA] flex items-center justify-center"
              style={{ boxShadow: '0 2px 8px rgba(59,130,246,0.2)' }}>
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-heading font-semibold bg-gradient-to-r from-[#3B82F6] to-[#67E8F9] bg-clip-text text-transparent">
              BlogHub
            </span>
          </div>
          <p className="text-xs text-[var(--color-text-muted)]">
            &copy; {new Date().getFullYear()} BlogHub. Crafted with care.
          </p>
        </div>
      </footer>
    </div>
  );
}
