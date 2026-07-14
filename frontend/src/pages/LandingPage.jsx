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
      gradient: 'from-violet-500 to-purple-600',
    },
    {
      icon: Users,
      title: 'Community Driven',
      description:
        'Connect with fellow writers, engage through comments, and build your audience in a vibrant community.',
      gradient: 'from-indigo-500 to-blue-600',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description:
        'Enterprise-grade security with JWT authentication, role-based access control, and encrypted data at rest.',
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description:
        'Built on modern tech stack with React, Node.js, and PostgreSQL for blazing fast performance at any scale.',
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      icon: MessageCircle,
      title: 'Real-time Comments',
      description:
        'Engage in meaningful discussions with a nested comment system that keeps conversations organized.',
      gradient: 'from-pink-500 to-rose-600',
    },
    {
      icon: Globe,
      title: 'Open Platform',
      description:
        'Share your knowledge with the world. Every post is discoverable, shareable, and built for the open web.',
      gradient: 'from-cyan-500 to-sky-600',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Active Writers' },
    { value: '50K+', label: 'Published Posts' },
    { value: '200K+', label: 'Monthly Readers' },
    { value: '99.9%', label: 'Uptime' },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] relative overflow-hidden">
      {/* ── Background Decorations ───────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-30%] left-[-15%] w-[700px] h-[700px] rounded-full bg-[var(--color-primary)] opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-[-30%] right-[-15%] w-[600px] h-[600px] rounded-full bg-[var(--color-accent)] opacity-[0.04] blur-[120px]" />
        <div className="absolute top-[40%] right-[20%] w-[400px] h-[400px] rounded-full bg-[var(--color-secondary)] opacity-[0.03] blur-[100px]" />
      </div>

      {/* ── Top Navbar ───────────────────────────── */}
      <nav className="sticky top-0 z-50 glass-navbar border-b" id="landing-navbar">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Brand Logo */}
            <Link
              to="/"
              className="flex items-center gap-2.5 group hover-float"
              id="landing-logo"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center shadow-lg shadow-[var(--color-primary)]/20 group-hover:shadow-[var(--color-primary)]/30 transition-shadow duration-300">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-heading font-bold bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] bg-clip-text text-transparent">
                BlogHub
              </span>
            </Link>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-all duration-200 cursor-pointer focus-ring"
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] hover:brightness-110 text-white shadow-lg shadow-[var(--color-primary)]/20 hover:shadow-[var(--color-primary)]/30 transition-all duration-300 hover-float"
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
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-[var(--color-glass-border)] text-[var(--color-text-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 transition-all duration-300"
                    id="landing-login-btn"
                  >
                    Log In
                  </Link>

                  {/* Sign Up Button */}
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] hover:brightness-110 text-white shadow-lg shadow-[var(--color-primary)]/20 hover:shadow-[var(--color-primary)]/30 transition-all duration-300 hover-float"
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
      <section className="relative z-10 pt-20 pb-16 px-4 sm:px-6 lg:px-8" id="hero-section">
        <div className="w-full mx-auto text-center animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-glass-border)] bg-[var(--color-glass-surface)] text-sm text-[var(--color-text-secondary)] mb-8 backdrop-blur-xl">
            <Sparkles className="w-4 h-4 text-[var(--color-primary)]" />
            <span>The modern blogging platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-heading font-extrabold leading-tight mb-6">
            <span className="text-[var(--color-text-primary)]">Where Ideas </span>
            <span className="bg-gradient-to-r from-[var(--color-primary)] via-[var(--color-secondary)] to-[var(--color-accent)] bg-clip-text text-transparent">
              Come Alive
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
            Write, share, and discover stories that matter. BlogHub gives you a
            premium, distraction-free writing experience with a powerful
            community of passionate readers and writers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {isAuthenticated ? (
              <Link
                to="/posts"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 text-base font-semibold rounded-2xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] hover:brightness-110 text-white shadow-xl shadow-[var(--color-primary)]/25 hover:shadow-[var(--color-primary)]/40 transition-all duration-300 hover-float"
                id="hero-go-to-posts"
              >
                <BookOpen className="w-5 h-5" />
                Go to Your Feed
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 text-base font-semibold rounded-2xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] hover:brightness-110 text-white shadow-xl shadow-[var(--color-primary)]/25 hover:shadow-[var(--color-primary)]/40 transition-all duration-300 hover-float"
                  id="hero-signup-btn"
                >
                  <PenSquare className="w-5 h-5" />
                  Start Writing — It's Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 text-base font-semibold rounded-2xl border border-[var(--color-glass-border)] text-[var(--color-text-primary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 transition-all duration-300 backdrop-blur-sm"
                  id="hero-login-btn"
                >
                  Sign In to Your Account
                  <ChevronRight className="w-5 h-5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Stats Bar ────────────────────────────── */}
      <section className="relative z-10 py-12 px-4 sm:px-6 lg:px-8" id="stats-section">
        <div className="w-full mx-auto">
          <div className="glass-card border border-[var(--color-glass-border)] rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 animate-slide-up">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-3xl sm:text-4xl font-heading font-extrabold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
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
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8" id="features-section">
        <div className="w-full mx-auto">
          {/* Section Header */}
          <div className="text-center mb-14 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mb-4 text-[var(--color-text-primary)]">
              Everything You Need to{' '}
              <span className="bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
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
                className="glass-card border border-[var(--color-glass-border)] rounded-2xl p-7 group animate-slide-up cursor-default"
                style={{ animationDelay: `${idx * 80}ms` }}
                id={`feature-card-${idx}`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}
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
        <div className="w-full mx-auto text-center animate-fade-in">
          <div className="glass-panel border border-[var(--color-glass-border)] rounded-3xl p-10 sm:p-14">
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
                className="inline-flex items-center gap-2.5 px-8 py-3.5 text-base font-semibold rounded-2xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] hover:brightness-110 text-white shadow-xl shadow-[var(--color-primary)]/25 hover:shadow-[var(--color-primary)]/40 transition-all duration-300 hover-float"
                id="cta-write-btn"
              >
                <PenSquare className="w-5 h-5" />
                Create Your First Post
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <Link
                to="/register"
                className="inline-flex items-center gap-2.5 px-8 py-3.5 text-base font-semibold rounded-2xl bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] hover:brightness-110 text-white shadow-xl shadow-[var(--color-primary)]/25 hover:shadow-[var(--color-primary)]/40 transition-all duration-300 hover-float"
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
      <footer className="relative z-10 border-t border-[var(--color-glass-border)] py-8 px-4 sm:px-6 lg:px-8" id="landing-footer">
        <div className="w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-heading font-semibold bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] bg-clip-text text-transparent">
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
