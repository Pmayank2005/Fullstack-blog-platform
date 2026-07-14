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
        className={`${sizeMap[size]} rounded-full object-cover ${className}`}
        style={{
          boxShadow: '0 0 0 2px rgba(59,130,246,0.2), 0 4px 12px rgba(0,0,0,0.15)',
        }}
      />
    );
  }

  return (
    <div
      className={`
        ${sizeMap[size]}
        rounded-full flex items-center justify-center
        text-white font-semibold
        ${className}
      `}
      style={{
        background: 'linear-gradient(135deg, #3B82F6, #60A5FA)',
        boxShadow: '0 0 0 2px rgba(59,130,246,0.2), 0 4px 12px rgba(59,130,246,0.25)',
      }}
    >
      {getInitials(username)}
    </div>
  );
}
