import { Loader2 } from 'lucide-react';

const variants = {
  primary: 'text-white',
  secondary: 'glass-card text-text-primary-theme hover:text-[#3B82F6] border-[rgba(255,255,255,0.10)] hover:border-[rgba(59,130,246,0.30)]',
  danger: 'text-white',
  ghost: 'text-text-secondary-theme hover:text-[#3B82F6]',
  accent: 'text-white',
};

const variantStyles = {
  primary: {
    background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
    boxShadow: '0 4px 20px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.18)',
  },
  secondary: {},
  danger: {
    background: 'linear-gradient(135deg, #EF4444, #F87171)',
    boxShadow: '0 4px 20px rgba(239,68,68,0.25), inset 0 1px 0 rgba(255,255,255,0.18)',
  },
  ghost: {
    background: 'transparent',
  },
  accent: {
    background: 'linear-gradient(135deg, #3B82F6, #67E8F9)',
    boxShadow: '0 4px 20px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.18)',
  },
};

const sizes = {
  sm: 'px-3.5 py-1.5 text-sm',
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
  style: propStyle = {},
  ...props
}) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        font-semibold rounded-xl
        transition-all duration-400 ease-out
        focus:outline-none focus-ring
        disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
        cursor-pointer
        backdrop-filter backdrop-blur-sm
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      style={{
        ...variantStyles[variant],
        ...propStyle,
        letterSpacing: '-0.01em',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      disabled={disabled || isLoading}
      onMouseEnter={(e) => {
        if (!disabled && !isLoading) {
          e.currentTarget.style.transform = 'translateY(-2px)';
          if (variant === 'primary' || variant === 'accent') {
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(59,130,246,0.40), 0 0 40px rgba(59,130,246,0.10), inset 0 1px 0 rgba(255,255,255,0.22)';
          } else if (variant === 'danger') {
            e.currentTarget.style.boxShadow = '0 8px 32px rgba(239,68,68,0.40), 0 0 40px rgba(239,68,68,0.10), inset 0 1px 0 rgba(255,255,255,0.22)';
          }
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        if (variant === 'primary' || variant === 'accent') {
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(59,130,246,0.25), inset 0 1px 0 rgba(255,255,255,0.18)';
        } else if (variant === 'danger') {
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(239,68,68,0.25), inset 0 1px 0 rgba(255,255,255,0.18)';
        }
      }}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
