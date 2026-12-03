import { useState, type CSSProperties } from 'react';
import { isN01AppUrlConfigured, N01_APP_URL } from '../config/appConfig';

interface TryN01LinkProps {
  className?: string;
  style?: CSSProperties;
  label?: string;
  onUnavailableClick?: () => void;
}

export function TryN01Link({
  className = 'btn-primary',
  style,
  label = 'TRY N01 ↗',
  onUnavailableClick,
}: TryN01LinkProps) {
  const [showUnavailable, setShowUnavailable] = useState(false);

  if (isN01AppUrlConfigured) {
    return (
      <a
        href={N01_APP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        style={style}
      >
        {label}
      </a>
    );
  }

  return (
    <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
      <button
        type="button"
        aria-disabled="true"
        className={className}
        style={{
          ...style,
          opacity: 0.72,
          cursor: 'not-allowed',
        }}
        title="N01 AI application URL is not configured yet (set N01_APP_URL in src/config/appConfig.ts)"
        onClick={() => {
          setShowUnavailable((prev) => !prev);
          onUnavailableClick?.();
        }}
      >
        {label} (Unavailable)
      </button>

      {showUnavailable && (
        <span
          role="status"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            left: 0,
            minWidth: '240px',
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--amber)',
            padding: '8px 10px',
            zIndex: 60,
            fontFamily: '"Space Mono", ui-monospace, monospace',
            fontSize: '11px',
            lineHeight: 1.45,
            color: 'var(--mint)',
          }}
        >
          AI application unavailable: set <code>N01_APP_URL</code> in{' '}
          <code>src/config/appConfig.ts</code>.
        </span>
      )}
    </span>
  );
}
