import React from 'react';

interface AvaMarkProps {
  className?: string;
  reactive?: boolean;
  label?: string;
}

/**
 * Geometric 3-triangle AVA brand mark (#2264E5 / #6B25D6 / #2264E5).
 * Supports a subtle sound-reactive scale/glow pulse when active.
 */
export function AvaMark({
  className = 'w-9 h-9',
  reactive = false,
  label = 'AVA — AGNAA Voice Agent Mark',
}: AvaMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 32 128 64"
      fill="none"
      role="img"
      aria-label={label}
      className={className}
    >
      <title>{label}</title>
      <polygon
        points="6.00,86.52 32.00,41.48 58.00,86.52"
        fill="#2264E5"
        style={{ transformOrigin: '32px 64px' }}
        className={
          reactive
            ? 'transition-transform duration-150 scale-y-110 animate-pulse'
            : 'transition-transform duration-300'
        }
      />
      <polygon
        points="38.00,41.48 64.00,86.52 90.00,41.48"
        fill="#6B25D6"
        style={{ transformOrigin: '64px 64px' }}
        className={
          reactive
            ? 'transition-transform duration-150 scale-y-125 animate-pulse'
            : 'transition-transform duration-300'
        }
      />
      <polygon
        points="70.00,86.52 96.00,41.48 122.00,86.52"
        fill="#2264E5"
        style={{ transformOrigin: '96px 64px' }}
        className={
          reactive
            ? 'transition-transform duration-150 scale-y-110 animate-pulse'
            : 'transition-transform duration-300'
        }
      />
    </svg>
  );
}

export default AvaMark;
