'use client';

import { DESIGN } from './DesignSystem';

export default function SpeechBubble({ children, side = 'left', color = DESIGN.blue, style }) {
  const isLeft = side === 'left';

  return (
    <div
      style={{
        position: 'relative',
        maxWidth: '75%',
        alignSelf: isLeft ? 'flex-start' : 'flex-end',
        background: isLeft ? 'rgba(12,21,37,0.85)' : `${color}12`,
        border: `1px solid ${isLeft ? color + '22' : color + '33'}`,
        borderRadius: isLeft
          ? '4px 20px 20px 20px'
          : '20px 4px 20px 20px',
        padding: '16px 20px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
        backdropFilter: DESIGN.cardBlur,
        color: DESIGN.body,
        fontSize: '15px',
        lineHeight: 1.6,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
