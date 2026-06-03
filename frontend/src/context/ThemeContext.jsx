import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark'); // 'light' or 'dark'
  const [isLoading, setIsLoading] = useState(true);

  // ── Initialize Theme on Mount ──────────────────────────
  useEffect(() => {
    const initTheme = () => {
      // 1. Check localStorage for saved preference
      const savedTheme = localStorage.getItem('theme');
      
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
        applyTheme(savedTheme);
        setIsLoading(false);
        return;
      }

      // 2. Check system preference
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const preferredTheme = prefersDark ? 'dark' : 'light';
      setTheme(preferredTheme);
      applyTheme(preferredTheme);
      setIsLoading(false);
    };

    initTheme();
  }, []);

  // ── Apply Theme to Document ────────────────────────────
  const applyTheme = (newTheme) => {
    const root = document.documentElement;
    if (newTheme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
  };

  // ── Toggle Theme ───────────────────────────────────────
  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  }, [theme]);

  // ── Set Theme Explicitly ───────────────────────────────
  const setThemeMode = useCallback((mode) => {
    if (mode === 'light' || mode === 'dark') {
      setTheme(mode);
      applyTheme(mode);
      localStorage.setItem('theme', mode);
    }
  }, []);

  const value = {
    theme,
    toggleTheme,
    setTheme: setThemeMode,
    isDark: theme === 'dark',
    isLight: theme === 'light',
    isLoading,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
