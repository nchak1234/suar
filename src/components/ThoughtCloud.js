'use client';

import { useState } from 'react';
import { DESIGN } from './DesignSystem';

export default function ThoughtCloud({ thought, index = 0, delay = 0 }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        animationDelay: `${delay}s`,
      }}
    >
      {!expanded ? (
        <button
          onClick={() => setExpanded(true)}
          className="floating blinking"
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'rgba(245, 158, 11, 0.12)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            animationDelay: `${index * 0.4}s`,
          }}
          title="Clique para ver o pensamento do recrutador"
        >
          💭
        </button>
      ) : (
        <div
          className="fade-up"
          style={{
            background: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.2)',
            borderRadius: '16px',
            padding: '12px 16px',
            fontSize: '13px',
            color: DESIGN.amberLight,
            lineHeight: 1.5,
            maxWidth: '280px',
            position: 'relative',
            cursor: 'pointer',
          }}
          onClick={() => setExpanded(false)}
        >
          <span style={{ fontSize: '14px', marginRight: '6px' }}>🧠</span>
          <span style={{ fontStyle: 'italic' }}>{thought}</span>
        </div>
      )}
    </div>
  );
}
