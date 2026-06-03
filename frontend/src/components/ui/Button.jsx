import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'bg-gradient-to-r from-primary to-secondary hover:brightness-110 text-white shadow-lg shadow-primary/20 hover:shadow-primary/30',
  secondary: 'glass-card text-text-primary-theme hover:text-primary border-border-theme hover:border-primary',
  danger: 'bg-gradient-to-r from-red-500 to-red-600 hover:brightness-110 text-white shadow-lg shadow-red-500/20 hover:shadow-red-500/30',
  ghost: 'hover:bg-primary/10 text-text-secondary-theme hover:text-primary',
  accent: 'bg-gradient-to-r from-primary to-accent hover:brightness-110 text-white shadow-lg shadow-primary/20 hover:shadow-primary/30',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        font-medium rounded-xl
        transition-all duration-300 ease-out
        focus:outline-none focus-ring
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        cursor-pointer hover-float
        backdrop-filter backdrop-blur-sm
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
