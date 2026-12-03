import { useEffect, useRef, useState } from 'react';

type TabKey = 'discover' | 'generate' | 'validate';

interface DemoConfig {
  label: string;
  prompt: string;
  subtitle: string;
  outputLines: string[];
  hasOracle: boolean;
  oracleLines: string[];
  doneStatus: string;
}

const DEMO_CONFIGS: Record<TabKey, DemoConfig> = {
  discover: {
    label: 'Discover',
    prompt: 'Analyze: “Inspect repository and discover 5 new feature opportunities.”',
    subtitle: 'Filters out existing features, trivial edits, and bug fixes.',
    outputLines: [
      '> n01 analyze --repo ./target-ts-service --commit a4f9c21',
      'intel: parsed 42 TypeScript modules, 18 Vitest suites, 6 core APIs',
      'discovered[5]:',
      '  01. Rate-limited webhook retry queue',
      '  02. Cursor-based pagination for audit logs',
      '  03. Schema-validated batch CSV importer',
      '  04. Per-tenant API key scoping & revocation',
      '  05. Structured OpenTelemetry span exporter',
    ],
    hasOracle: false,
    oracleLines: [],
    doneStatus: 'Discovery complete: 5 distinct tasks queued',
  },
  generate: {
    label: 'Generate',
    prompt: 'Generate: “Build task spec, Vitest suite, and reference patch via Ollama.”',
    subtitle: 'Powered by local Qwen2.5-Coder inference and Git patch management.',
    outputLines: [
      '> n01 generate --task 02 --model qwen2.5-coder',
      'spec: task-02/requirements.md (acceptance criteria + constraints)',
      'tests: task-02/tests/audit-pagination.test.ts (8 feature + edge cases)',
      'patch: task-02/solution/oracle.patch (+142 / -11 lines)',
      'status: task package ready for Harbor packaging',
    ],
    hasOracle: false,
    oracleLines: [],
    doneStatus: 'Task package & reference patch generated',
  },
  validate: {
    label: 'Validate',
    prompt: 'Validate: “Run baseline (NOP) and reference (Oracle) in Harbor + Docker.”',
    subtitle: 'Execution evidence rather than assumed success.',
    outputLines: [
      '> harbor run --task task-02 --mode nop --env docker',
      'vitest regression: 18/18 passed',
      'vitest feature:    0/8 passed (expected baseline failure)',
      'nop_status: VERIFIED — new tests fail on untouched repo',
    ],
    hasOracle: true,
    oracleLines: [
      '> harbor run --task task-02 --mode oracle --env docker',
      'patch applied: oracle.patch',
      'vitest regression: 18/18 passed | vitest feature: 8/8 passed',
      'reward: 1.0 | oracle_status: ✅ VERIFIED',
    ],
    doneStatus: 'NOP verified — ready to run Oracle validation',
  },
};

const MARQUEE_SEGMENT =
  'N01.EXE • Repo Input → Feature Discovery → Task Gen → NOP & Oracle Validation • ';
const ASCII_FACES = ['[=o_o=]', '["o_o"]', '[=o_o=]', '[ o_o ]'];

export function DemoExe() {
  const [activeTab, setActiveTab] = useState<TabKey>('discover');
  const [phase, setPhase] = useState<'idle' | 'streaming' | 'done' | 'oracle_done'>('idle');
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

  const handleRunOracle = () => {
    const config = DEMO_CONFIGS[activeTab];
    if (!config.hasOracle || phase !== 'done') return;
    setDisplayedText((prev) => `${prev}\n${config.oracleLines.join('\n')}`);
    setPhase('oracle_done');
  };

  const config = DEMO_CONFIGS[activeTab];

  let statusText = 'Pipeline status: idle';
  if (phase === 'streaming') {
    statusText = `executing… ${ASCII_FACES[faceIdx]}`;
  } else if (phase === 'done') {
    statusText = config.doneStatus;
  } else if (phase === 'oracle_done') {
    statusText = 'Harbor validation: NOP + Oracle verified (reward 1.0)';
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
        <h2 className="preset-h2">RUN IT. SEE THE PIPELINE.</h2>
        <p className="preset-body" style={{ color: 'var(--mint)' }}>
          DEMO.EXE / Discover. Generate. Validate in Harbor.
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
            {(['discover', 'generate', 'validate'] as TabKey[]).map((key) => {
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
                    transition:
                      'background-color 140ms ease, color 140ms ease, border-color 140ms ease',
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
            <div style={{ fontSize: '12px', color: 'var(--sage)' }}>Pipeline stage</div>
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
            <div style={{ fontSize: '12px', color: 'var(--sage)' }}>{config.subtitle}</div>
          </div>

          {/* Output Terminal Box */}
          <div
            style={{
              backgroundColor: 'var(--surface)',
              border: '1px solid var(--border)',
              padding: '12px',
              minHeight: '150px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div style={{ display: 'grid', gap: '8px' }}>
              <div style={{ fontSize: '12px', color: 'var(--sage)' }}>Execution output</div>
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
                  phase === 'done' && config.hasOracle
                    ? 'var(--amber)'
                    : phase === 'oracle_done'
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
              Run stage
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

            {config.hasOracle && phase === 'done' && (
              <button
                type="button"
                onClick={handleRunOracle}
                style={{
                  fontFamily: 'VT323, ui-monospace, monospace',
                  fontSize: '20px',
                  padding: '8px 16px',
                  border: '1px solid var(--amber)',
                  backgroundColor: 'var(--amber)',
                  color: 'var(--bg)',
                }}
              >
                Run Oracle
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
