import { getInitials } from '../../lib/utils.js';

const sizeMap = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg',
};

export default function Avatar({ username, avatar, size = 'md', className = '' }) {
  if (avatar) {
    return (
      <img
        src={avatar}
        alt={username}
        className={`${sizeMap[size]} rounded-full object-cover ring-2 ring-border-theme ${className}`}
      />
    );
  }

  return (
    <div
      className={`
        ${sizeMap[size]}
        rounded-full flex items-center justify-center
        bg-gradient-to-br from-primary to-secondary
        text-white font-semibold
        ring-2 ring-border-theme
        ${className}
      `}
    >
      {getInitials(username)}
    </div>
  );
}
