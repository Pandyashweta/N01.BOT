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
    purpose: 'Grab a clean copy of the repo at a fixed commit.',
    input: 'Repo URL, branch, and commit hash.',
    processing:
      'Clones the repo, checks out that commit, and spots the language and test runner.',
    output: 'A clean workspace ready to inspect.',
  },
  {
    num: '02',
    title: 'Repository Analysis',
    purpose: 'Figure out how the project is laid out and what it already does.',
    input: 'The clean workspace.',
    processing:
      'Reads the folder tree, public APIs, dependencies, and existing test files.',
    output: 'A map of the codebase and where tests live.',
  },
  {
    num: '03',
    title: 'Feature Discovery',
    purpose: 'Find real features worth building instead of tiny tweaks or bug fixes.',
    input: 'The codebase map.',
    processing:
      'Asks local Qwen Coder (via Ollama) for self-contained feature ideas and drops duplicates or fixes.',
    output: 'A shortlist of five solid feature ideas.',
  },
  {
    num: '04',
    title: 'Task Generation',
    purpose: 'Turn each idea into a clear engineering task.',
    input: 'A chosen feature idea and the files around it.',
    processing:
      'Writes the problem statement, what needs to pass, and any constraints.',
    output: 'A finished task spec.',
  },
  {
    num: '05',
    title: 'Test and Solution Generation',
    purpose: 'Write the tests that check the feature and a working patch that passes them.',
    input: 'The task spec and the repo test setup.',
    processing:
      'Generates new feature tests, keeps regression checks intact, and exports a clean Git diff.',
    output: 'New test files and a reference oracle.patch.',
  },
  {
    num: '06',
    title: 'Harbor Validation',
    purpose: 'Prove the tests fail before the patch and pass after it.',
    input: 'The task spec, tests, patch, and base commit.',
    processing:
      'Runs NOP (unpatched: new tests must fail, old tests pass) and Oracle (patched: everything passes) in Docker via Harbor.',
    output: 'A packaged task bundle with logs and pass/fail results.',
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
            How N01 goes from a Git commit to a verified task package.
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
