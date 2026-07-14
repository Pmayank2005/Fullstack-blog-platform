import { forwardRef } from 'react';

const Textarea = forwardRef(function Textarea(
  { label, error, id, rows = 5, className = '', ...props },
  ref
) {
  return (
    <div className="space-y-2">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-text-secondary-theme"
          style={{ letterSpacing: '-0.01em' }}
        >
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        className={`
          w-full px-4 py-3
          glass-input border
          rounded-xl text-text-primary-theme
          placeholder:text-text-secondary-theme/50
          transition-all duration-400
          resize-y
          focus:outline-none focus-ring
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-red-500/50 focus:border-red-400' : ''}
          ${className}
        `}
        style={{
          background: 'rgba(255,255,255,0.04)',
          borderColor: error ? 'rgba(239,68,68,0.35)' : 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(20px)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), inset 0 0 20px rgba(0,0,0,0.02)',
          fontSize: '0.9375rem',
          letterSpacing: '-0.01em',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        onFocus={(e) => {
          e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.12), 0 0 24px rgba(59, 130, 246, 0.08), 0 0 48px rgba(59, 130, 246, 0.03), inset 0 1px 0 rgba(255, 255, 255, 0.06)';
          e.target.style.background = 'rgba(255,255,255,0.06)';
          e.target.style.borderColor = '#3B82F6';
        }}
        onBlur={(e) => {
          e.target.style.boxShadow = 'inset 0 1px 0 rgba(255, 255, 255, 0.04), inset 0 0 20px rgba(0,0,0,0.02)';
          e.target.style.background = 'rgba(255,255,255,0.04)';
          e.target.style.borderColor = error ? 'rgba(239,68,68,0.35)' : 'rgba(255,255,255,0.08)';
        }}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-400 mt-1 animate-slide-down">{error}</p>
      )}
    </div>
  );
});

export default Textarea;
