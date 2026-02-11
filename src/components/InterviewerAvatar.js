'use client';

import { DESIGN } from './DesignSystem';

export default function InterviewerAvatar({ emoji = '🏢', color = DESIGN.blue, size = 64, speaking = false, style }) {
  return (
    <div
      className={speaking ? 'speaking' : 'breathing'}
      style={{
        width: size,
        height: size,
        minWidth: size,
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${color}33, ${color}11)`,
        border: `2px solid ${color}44`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.45,
        ...style,
      }}
    >
      {emoji}
    </div>
  );
}
