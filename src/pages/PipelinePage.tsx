import { useState } from 'react';

interface PipelineStage {
  num: string;
  title: string;
  purpose: string;
  input: string;
  processing: string;
  output: string;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    num: '01',
    title: 'Repository Intake',
    purpose: 'Establish a clean, deterministic starting point from an approved Git repository.',
    input: 'Approved repository URL, target branch, and pinned base commit hash.',
    processing:
      'Clones the repository, checks out the pinned commit, and detects language, build tooling, and test runner.',
    output: 'Immutable workspace snapshot and repository metadata manifest.',
  },
  {
    num: '02',
    title: 'Repository Analysis',
    purpose: 'Build a structured understanding of codebase architecture, APIs, and test coverage.',
    input: 'Workspace snapshot and repository metadata manifest.',
    processing:
      'Parses source tree structure, public interfaces, dependency graphs, and existing test suites.',
    output: 'Codebase intelligence index and module dependency summary.',
  },
  {
    num: '03',
    title: 'Feature Discovery',
    purpose: 'Identify meaningful new feature opportunities while filtering out trivial edits.',
    input: 'Codebase intelligence index and existing feature surface.',
    processing:
      'Prompts local Qwen Coder via Ollama to propose self-contained, testable feature additions and exclude bug fixes.',
    output: 'Ranked list of candidate feature specifications with scope boundaries.',
  },
  {
    num: '04',
    title: 'Task Generation',
    purpose: 'Transform each discovered feature into a clear, reproducible engineering challenge.',
    input: 'Selected feature candidate and relevant source context.',
    processing:
      'Drafts problem statement, acceptance criteria, constraints, and target file hints.',
    output: 'Structured task specification (requirements and evaluation criteria).',
  },
  {
    num: '05',
    title: 'Test and Solution Generation',
    purpose: 'Create executable verification tests and a working reference implementation patch.',
    input: 'Structured task specification and repository test framework configuration.',
    processing:
      'Generates feature-specific tests, regression checks, and a Git diff reference patch.',
    output: 'Test suite additions and reproducible oracle.patch.',
  },
  {
    num: '06',
    title: 'Harbor Validation',
    purpose: 'Verify task correctness through isolated NOP and Oracle container execution.',
    input: 'Task package, test suite, oracle.patch, and base commit.',
    processing:
      'Runs NOP (untouched repo: new tests must fail, regression must pass) and Oracle (patched repo: all tests must pass) in Docker via Harbor.',
    output: 'Packaged Harbor task bundle, execution logs, and validation report.',
  },
];

export function PipelinePage() {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({ '01': true });

  const toggleStage = (num: string) => {
    setExpanded((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const setAll = (open: boolean) => {
    const next: Record<string, boolean> = {};
    for (const stage of PIPELINE_STAGES) {
      next[stage.num] = open;
    }
    setExpanded(next);
  };

  return (
    <section
      className="container"
      style={{
        padding: '48px 0 64px',
        display: 'flex',
        flexDirection: 'column',
        gap: '28px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p className="preset-micro" style={{ color: 'var(--amber)' }}>
            ROUTE / /pipeline
          </p>
          <h1 className="preset-h1">Six-Stage Pipeline</h1>
          <p className="preset-lead" style={{ color: 'var(--sage)', maxWidth: '720px' }}>
            Inspect each stage of the N01 task factory from repository intake to Harbor validation.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            className="btn-ghost-border"
            style={{ padding: '8px 14px' }}
            onClick={() => setAll(true)}
          >
            Expand All
          </button>
          <button
            type="button"
            className="btn-ghost-border"
            style={{ padding: '8px 14px' }}
            onClick={() => setAll(false)}
          >
            Collapse All
          </button>
        </div>
      </div>

      {/* Connected Technical Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {PIPELINE_STAGES.map((stage, idx) => {
          const isOpen = Boolean(expanded[stage.num]);
          const isLast = idx === PIPELINE_STAGES.length - 1;

          return (
            <div key={stage.num} style={{ display: 'flex', flexDirection: 'column' }}>
              <div
                style={{
                  backgroundColor: 'var(--surface)',
                  border: isOpen ? '1px solid var(--mint)' : '1px solid var(--border)',
                  transition: 'border-color 150ms ease',
                }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleStage(stage.num)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    padding: '18px 20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                    textAlign: 'left',
                    color: 'var(--mint)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                      {stage.num}
                    </span>
                    <span className="preset-ui" style={{ color: 'var(--mint)' }}>
                      {stage.title}
                    </span>
                  </div>
                  <span className="preset-micro" style={{ color: 'var(--sage)' }}>
                    {isOpen ? '[-]' : '[+]'}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="grid-2-responsive"
                    style={{
                      borderTop: '1px dashed var(--border)',
                      padding: '18px 20px',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(50px, 1fr))',
                      gap: '16px',
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                        PURPOSE
                      </span>
                      <p className="preset-body" style={{ color: 'var(--mint)' }}>
                        {stage.purpose}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                        INPUT
                      </span>
                      <p className="preset-body" style={{ color: 'var(--sage)' }}>
                        {stage.input}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                        PROCESSING
                      </span>
                      <p className="preset-body" style={{ color: 'var(--sage)' }}>
                        {stage.processing}
                      </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                        OUTPUT
                      </span>
                      <p className="preset-body" style={{ color: 'var(--mint)' }}>
                        {stage.output}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {!isLast && (
                <div
                  aria-hidden="true"
                  style={{
                    width: '1px',
                    height: '16px',
                    backgroundColor: 'var(--border)',
                    marginLeft: '28px',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
