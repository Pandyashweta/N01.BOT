import { useEffect, useRef, useState } from 'react';

type TabKey = 'ask' | 'draft' | 'automate';

interface DemoConfig {
  label: string;
  prompt: string;
  outputLines: string[];
  hasApproval: boolean;
  approvalLines: string[];
  doneStatus: string;
}

const DEMO_CONFIGS: Record<TabKey, DemoConfig> = {
  ask: {
    label: 'Ask',
    prompt: 'Ask: “What changed in the latest release?”',
    outputLines: [
      '> ask ./release-notes.txt',
      'source: const commits = ["fix: billing edge-case", "feat: export csv"]',
      'answer: Latest release fixes a billing edge-case and adds CSV export for reports.',
    ],
    hasApproval: false,
    approvalLines: [],
    doneStatus: 'Answer ready for review',
  },
  draft: {
    label: 'Draft',
    prompt: 'Draft: “Generate v1 email + changelog and mark uncertain claims.”',
    outputLines: [
      '> draft ./announcement.md',
      'source: release-notes.txt',
      'Subject: Your latest workspace update',
      'Hi team, this release fixes billing edge cases and adds CSV exports. Review the release notes before sharing.',
      'Status: pending human review',
    ],
    hasApproval: true,
    approvalLines: [
      'approval: ✅ Human approved draft',
      'draft: ready for optional automation',
    ],
    doneStatus: 'Human approval: pending',
  },
  automate: {
    label: 'Automate',
    prompt: 'Automate: “Run nightly digest only after human sign-off.”',
    outputLines: [
      '> automate ./nightly-workflow.json',
      'schedule: Mondays',
      'step 1: collect release notes',
      'step 2: draft digest',
      'step 3: wait approval',
      'status: no execution until human approval',
    ],
    hasApproval: true,
    approvalLines: [
      'approval: ✅ Human approved draft',
      'automation: approved and ready',
    ],
    doneStatus: 'Human approval: pending',
  },
};

const MARQUEE_SEGMENT = 'N01.EXE • Ask → Draft → Human Approval → Automate • ';
const ASCII_FACES = ['[=o_o=]', '["o_o"]', '[=o_o=]', '[ o_o ]'];

export function DemoExe() {
  const [activeTab, setActiveTab] = useState<TabKey>('ask');
  const [phase, setPhase] = useState<'idle' | 'streaming' | 'done' | 'approved'>('idle');
  const [displayedText, setDisplayedText] = useState<string>('> ready');
  const [faceIdx, setFaceIdx] = useState<number>(0);

  const timerRef = useRef<number | null>(null);
  const faceTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (faceTimerRef.current !== null) {
      window.clearInterval(faceTimerRef.current);
      faceTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleTabChange = (tab: TabKey) => {
    clearTimers();
    setActiveTab(tab);
    setPhase('idle');
    setDisplayedText('> ready');
  };

  const handleRunDemo = () => {
    clearTimers();
    const config = DEMO_CONFIGS[activeTab];
    const fullText = config.outputLines.join('\n');
    let index = 0;

    setPhase('streaming');
    setDisplayedText('');

    faceTimerRef.current = window.setInterval(() => {
      setFaceIdx((prev) => (prev + 1) % ASCII_FACES.length);
    }, 220);

    // Stream character-by-character smoothly
    const intervalMs = Math.max(18, Math.floor(3200 / Math.max(1, fullText.length)));
    timerRef.current = window.setInterval(() => {
      index += 1;
      setDisplayedText(fullText.slice(0, index));
      if (index >= fullText.length) {
        clearTimers();
        setPhase('done');
      }
    }, intervalMs);
  };

  const handleReset = () => {
    clearTimers();
    setPhase('idle');
    setDisplayedText('> ready');
  };

  const handleApprove = () => {
    const config = DEMO_CONFIGS[activeTab];
    if (!config.hasApproval || phase !== 'done') return;
    setDisplayedText((prev) => `${prev}\n${config.approvalLines.join('\n')}`);
    setPhase('approved');
  };

  const config = DEMO_CONFIGS[activeTab];

  let statusText = 'Human approval: not started';
  if (phase === 'streaming') {
    statusText = `loading… ${ASCII_FACES[faceIdx]}`;
  } else if (phase === 'done') {
    statusText = config.doneStatus;
  } else if (phase === 'approved') {
    statusText = 'Human approval: approved manually';
  }

  return (
    <section
      id="demo"
      className="container anchor-section"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        padding: '64px 0',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 className="preset-h2">RUN IT. SEE THE DIFFERENCE.</h2>
        <p className="preset-body" style={{ color: 'var(--mint)' }}>
          DEMO.EXE / Ask. Draft. Approve. Move forward.
        </p>
      </div>

      {/* Interactive Terminal Container */}
      <div
        style={{
          width: '100%',
          minHeight: '380px',
          backgroundColor: 'var(--bg)',
          border: '1px solid var(--border)',
          fontFamily: '"Space Mono", ui-monospace, monospace',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top Marquee Strip */}
        <div
          style={{
            backgroundColor: 'var(--surface)',
            borderBottom: '1px solid var(--border)',
            overflow: 'hidden',
            whiteSpace: 'nowrap',
          }}
        >
          <div className="demo-marquee-track">
            <span
              style={{
                padding: '10px 0',
                color: 'var(--mint)',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              {MARQUEE_SEGMENT.repeat(6)}
            </span>
            <span
              style={{
                padding: '10px 0',
                color: 'var(--mint)',
                fontSize: '12px',
                fontWeight: 700,
              }}
              aria-hidden="true"
            >
              {MARQUEE_SEGMENT.repeat(6)}
            </span>
          </div>
        </div>

        {/* Terminal Body */}
        <div
          style={{
            padding: '14px',
            display: 'grid',
            gap: '12px',
            flex: 1,
          }}
        >
          {/* Tablist */}
          <div role="tablist" aria-label="Demo modes" style={{ display: 'flex', gap: '8px' }}>
            {(['ask', 'draft', 'automate'] as TabKey[]).map((key) => {
              const isSelected = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleTabChange(key)}
                  style={{
                    fontFamily: 'VT323, ui-monospace, monospace',
                    fontSize: '22px',
                    lineHeight: 1.1,
                    padding: '8px 12px',
                    border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
                    backgroundColor: isSelected ? 'var(--accent)' : 'var(--surface)',
                    color: isSelected ? 'var(--on-accent)' : 'var(--sage)',
                    transition: 'background-color 140ms ease, color 140ms ease, border-color 140ms ease',
                  }}
                >
                  {DEMO_CONFIGS[key].label}
                </button>
              );
            })}
          </div>

          {/* Prompt Example Box */}
          <div
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              padding: '12px',
              display: 'grid',
              gap: '10px',
            }}
          >
            <div style={{ fontSize: '12px', color: 'var(--sage)' }}>Prompt example</div>
            <div
              style={{
                fontFamily: 'VT323, ui-monospace, monospace',
                fontSize: '27px',
                lineHeight: 1.2,
                color: 'var(--mint)',
              }}
            >
              {config.prompt}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--sage)' }}>
              From your knowledge. Ready for your review.
            </div>
          </div>

          {/* Output Terminal Box */}
          <div
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              padding: '12px',
              minHeight: '140px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div style={{ display: 'grid', gap: '8px' }}>
              <div style={{ fontSize: '12px', color: 'var(--sage)' }}>Run demo output</div>
              <pre
                style={{
                  margin: 0,
                  fontFamily: '"Space Mono", ui-monospace, monospace',
                  fontSize: '12px',
                  lineHeight: 1.6,
                  color: 'var(--mint)',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {displayedText}
                {phase === 'streaming' && <span className="demo-cursor" aria-hidden="true" />}
              </pre>
            </div>

            <div
              style={{
                fontSize: '12px',
                color:
                  phase === 'done' && config.hasApproval
                    ? 'var(--amber)'
                    : phase === 'approved'
                      ? 'var(--mint)'
                      : 'var(--sage)',
              }}
            >
              {statusText}
            </div>
          </div>

          {/* Action Buttons Row */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <button
              type="button"
              disabled={phase === 'streaming'}
              onClick={handleRunDemo}
              style={{
                fontFamily: 'VT323, ui-monospace, monospace',
                fontSize: '20px',
                padding: '8px 16px',
                border:
                  phase === 'streaming' ? '1px solid var(--border)' : '1px solid var(--accent)',
                backgroundColor: phase === 'streaming' ? 'var(--surface)' : 'var(--accent)',
                color: phase === 'streaming' ? 'var(--sage)' : 'var(--on-accent)',
                opacity: phase === 'streaming' ? 0.65 : 1,
                cursor: phase === 'streaming' ? 'not-allowed' : 'pointer',
              }}
            >
              Run demo
            </button>

            <button
              type="button"
              onClick={handleReset}
              style={{
                fontFamily: 'VT323, ui-monospace, monospace',
                fontSize: '20px',
                padding: '8px 16px',
                border: '1px solid var(--border)',
                backgroundColor: 'transparent',
                color: 'var(--mint)',
              }}
            >
              Reset
            </button>

            {config.hasApproval && phase === 'done' && (
              <button
                type="button"
                onClick={handleApprove}
                style={{
                  fontFamily: 'VT323, ui-monospace, monospace',
                  fontSize: '20px',
                  padding: '8px 16px',
                  border: '1px solid var(--amber)',
                  backgroundColor: 'var(--amber)',
                  color: 'var(--bg)',
                }}
              >
                Approve draft
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
