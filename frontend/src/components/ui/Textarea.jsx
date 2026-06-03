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
        >
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        id={id}
        rows={rows}
        className={`
          w-full px-4 py-2.5
          glass-input border
          rounded-xl text-text-primary-theme
          placeholder:text-text-secondary-theme/60
          transition-all duration-300
          resize-y
          focus:outline-none focus-ring
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-red-500/50 focus:border-red-400' : 'border-border-theme'}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-400 mt-1 animate-slide-down">{error}</p>
      )}
    </div>
  );
});

export default Textarea;
