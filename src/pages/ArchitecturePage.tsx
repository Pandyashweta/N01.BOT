import { useState } from 'react';

interface ArchNode {
  id: string;
  label: string;
  group: string;
  purpose: string;
  responsibilities: string[];
  inputs: string;
  outputs: string;
  sourceModules: string[];
  children?: ArchNode[];
}

const ARCHITECTURE_TREE: ArchNode = {
  id: 'n01-root',
  label: 'N01',
  group: 'SYSTEM ROOT',
  purpose:
    'Orchestrate end-to-end transformation of software repositories into validated engineering tasks.',
  responsibilities: [
    'Coordinate six-layer pipeline execution',
    'Enforce reproducibility across commits, containers, and outputs',
  ],
  inputs: 'Approved repository URL and pinned commit hash',
  outputs: 'Harbor task packages and NOP/Oracle validation reports',
  sourceModules: ['n01/cli.py', 'n01/pipeline.py'],
  children: [
    {
      id: 'repository-layer',
      label: 'Repository Layer',
      group: 'LAYER 01',
      purpose: 'Acquire target repositories at deterministic commits and detect build/test tooling.',
      responsibilities: [
        'Clone repository and checkout pinned commit',
        'Identify language, package manager, and test runner',
      ],
      inputs: 'Git repository URL, branch, commit SHA',
      outputs: 'Immutable workspace snapshot and environment profile',
      sourceModules: ['n01/repo/intake.py', 'n01/repo/detector.py'],
      children: [
        {
          id: 'repo-intake',
          label: 'Repository Intake',
          group: 'MODULE',
          purpose: 'Fetch and isolate the target codebase at a clean starting commit.',
          responsibilities: ['Git clone and commit checkout', 'Verify clean working tree'],
          inputs: 'Repository URL, commit SHA',
          outputs: 'Clean local Git checkout',
          sourceModules: ['n01/repo/intake.py'],
        },
        {
          id: 'toolchain-detector',
          label: 'Toolchain Detector',
          group: 'MODULE',
          purpose: 'Detect language runtime, build system, and test framework.',
          responsibilities: ['Inspect package.json, pyproject.toml, CMakeLists.txt'],
          inputs: 'Clean local Git checkout',
          outputs: 'Language & test runner configuration',
          sourceModules: ['n01/repo/detector.py'],
        },
      ],
    },
    {
      id: 'intelligence-layer',
      label: 'Intelligence Layer',
      group: 'LAYER 02',
      purpose: 'Analyze repository architecture, APIs, dependencies, and existing test coverage.',
      responsibilities: [
        'Index source modules and public entrypoints',
        'Map test suites to implementation files',
      ],
      inputs: 'Workspace snapshot and toolchain configuration',
      outputs: 'Structured repository intelligence graph',
      sourceModules: ['n01/intel/analyzer.py', 'n01/intel/context.py'],
      children: [
        {
          id: 'ast-indexer',
          label: 'AST & API Indexer',
          group: 'MODULE',
          purpose: 'Extract module exports, classes, and functions for grounded context.',
          responsibilities: ['Parse source tree', 'Summarize public interfaces'],
          inputs: 'Repository source files',
          outputs: 'API surface summary',
          sourceModules: ['n01/intel/analyzer.py'],
        },
        {
          id: 'coverage-mapper',
          label: 'Dependency & Coverage Mapper',
          group: 'MODULE',
          purpose: 'Map existing test files and module dependencies.',
          responsibilities: ['Locate test suites', 'Identify untested extension points'],
          inputs: 'Repository source & test directories',
          outputs: 'Dependency & test coverage map',
          sourceModules: ['n01/intel/context.py'],
        },
      ],
    },
    {
      id: 'discovery-layer',
      label: 'Discovery Layer',
      group: 'LAYER 03',
      purpose: 'Identify meaningful feature-development opportunities while filtering out noise.',
      responsibilities: [
        'Propose five distinct feature candidates per repository',
        'Filter out bug fixes, trivial edits, and existing features',
      ],
      inputs: 'Repository intelligence graph',
      outputs: 'Ranked feature candidate specifications',
      sourceModules: ['n01/discovery/proposer.py', 'n01/discovery/filter.py'],
      children: [
        {
          id: 'opportunity-finder',
          label: 'Feature Opportunity Finder',
          group: 'MODULE',
          purpose: 'Use local Qwen Coder via Ollama to propose self-contained features.',
          responsibilities: ['Generate candidate feature proposals', 'Assign scope boundaries'],
          inputs: 'API surface & coverage map',
          outputs: 'Raw feature proposals',
          sourceModules: ['n01/discovery/proposer.py'],
        },
        {
          id: 'noise-filter',
          label: 'Bug-Fix & Noise Filter',
          group: 'MODULE',
          purpose: 'Exclude bug fixes, formatting changes, and duplicate capabilities.',
          responsibilities: ['Deduplicate candidates', 'Verify feature novelty'],
          inputs: 'Raw feature proposals',
          outputs: 'Filtered 5-task candidate set',
          sourceModules: ['n01/discovery/filter.py'],
        },
      ],
    },
    {
      id: 'generation-layer',
      label: 'Generation Layer',
      group: 'LAYER 04',
      purpose: 'Synthesize task requirements, executable tests, and reference implementation patches.',
      responsibilities: [
        'Generate clear acceptance criteria and constraints',
        'Author feature/regression tests and oracle.patch',
      ],
      inputs: 'Filtered feature candidate set & source context',
      outputs: 'Task specs, test suites, and reference patches',
      sourceModules: [
        'n01/gen/task_spec.py',
        'n01/gen/test_gen.py',
        'n01/gen/solution_gen.py',
      ],
      children: [
        {
          id: 'task-spec-gen',
          label: 'Task Spec Generator',
          group: 'MODULE',
          purpose: 'Create structured problem statements and acceptance criteria.',
          responsibilities: ['Write requirements.md', 'Define constraints and expected behavior'],
          inputs: 'Selected feature candidate',
          outputs: 'Task requirements document',
          sourceModules: ['n01/gen/task_spec.py'],
        },
        {
          id: 'test-suite-gen',
          label: 'Test Suite Generator',
          group: 'MODULE',
          purpose: 'Generate feature tests and regression checks for the repo test runner.',
          responsibilities: ['Author Vitest, pytest, or CTest cases', 'Include edge cases'],
          inputs: 'Task requirements + existing test patterns',
          outputs: 'Executable test files',
          sourceModules: ['n01/gen/test_gen.py'],
        },
        {
          id: 'solution-patch-gen',
          label: 'Reference Patch Engine',
          group: 'MODULE',
          purpose: 'Produce a working implementation and export a clean Git diff.',
          responsibilities: ['Implement feature', 'Export reproducible oracle.patch'],
          inputs: 'Task requirements + feature tests',
          outputs: 'oracle.patch',
          sourceModules: ['n01/gen/solution_gen.py'],
        },
      ],
    },
    {
      id: 'execution-layer',
      label: 'Execution Layer',
      group: 'LAYER 05',
      purpose: 'Run isolated container validation for both NOP baseline and Oracle reference checks.',
      responsibilities: [
        'Package tasks into Harbor-compatible Docker environments',
        'Execute NOP and Oracle validation runs',
      ],
      inputs: 'Task spec, tests, oracle.patch, base commit',
      outputs: 'Container execution logs and pass/fail signals',
      sourceModules: ['n01/exec/docker_env.py', 'n01/exec/harbor_runner.py'],
      children: [
        {
          id: 'docker-runtime',
          label: 'Docker Runtime',
          group: 'MODULE',
          purpose: 'Provide deterministic, isolated execution containers.',
          responsibilities: ['Pin dependencies and compilers', 'Isolate filesystem state'],
          inputs: 'Task Dockerfile & base commit',
          outputs: 'Isolated container instance',
          sourceModules: ['n01/exec/docker_env.py'],
        },
        {
          id: 'harbor-harness',
          label: 'Harbor Harness',
          group: 'MODULE',
          purpose: 'Standardize task packaging and automated evaluation.',
          responsibilities: ['Run NOP & Oracle checks', 'Capture reward scores and logs'],
          inputs: 'Task package + Docker container',
          outputs: 'Evaluation logs and reward metrics',
          sourceModules: ['n01/exec/harbor_runner.py'],
        },
      ],
    },
    {
      id: 'output-layer',
      label: 'Output Layer',
      group: 'LAYER 06',
      purpose: 'Export verified task packages and structured validation evidence.',
      responsibilities: [
        'Assemble portable Harbor task directories',
        'Emit execution logs and validation summaries',
      ],
      inputs: 'Verified Harbor runs',
      outputs: 'Task packages and validation reports',
      sourceModules: ['n01/output/packager.py', 'n01/output/reporter.py'],
      children: [
        {
          id: 'task-packages',
          label: 'Task Packages',
          group: 'ARTIFACT',
          purpose: 'Self-contained engineering challenge directories ready for benchmarking.',
          responsibilities: ['Bundle spec, tests, Dockerfile, and oracle.patch'],
          inputs: 'Generation & Execution layers',
          outputs: 'Harbor task directory',
          sourceModules: ['n01/output/packager.py'],
        },
        {
          id: 'validation-reports',
          label: 'Validation Reports',
          group: 'ARTIFACT',
          purpose: 'Auditable evidence of NOP failure and Oracle pass.',
          responsibilities: ['Record test counts, logs, and reward scores'],
          inputs: 'Harbor evaluation outputs',
          outputs: 'JSON/Markdown validation report',
          sourceModules: ['n01/output/reporter.py'],
        },
      ],
    },
  ],
};

function flattenNodes(node: ArchNode): ArchNode[] {
  const list = [node];
  if (node.children) {
    for (const child of node.children) {
      list.push(...flattenNodes(child));
    }
  }
  return list;
}

const ALL_NODES = flattenNodes(ARCHITECTURE_TREE);

export function ArchitecturePage() {
  const [selectedId, setSelectedId] = useState<string>('repository-layer');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const selectedNode = ALL_NODES.find((n) => n.id === selectedId) ?? ARCHITECTURE_TREE;

  const toggleCollapse = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderNode = (node: ArchNode, depth = 0) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isCollapsed = Boolean(collapsed[node.id]);
    const isSelected = selectedId === node.id;

    return (
      <div
        key={node.id}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
          marginLeft: depth > 0 ? '20px' : '0',
          paddingLeft: depth > 0 ? '14px' : '0',
          borderLeft: depth > 0 ? '1px solid var(--border)' : 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {hasChildren && (
            <button
              type="button"
              aria-label={`${isCollapsed ? 'Expand' : 'Collapse'} ${node.label}`}
              onClick={() => toggleCollapse(node.id)}
              style={{
                padding: '4px 8px',
                border: '1px solid var(--border)',
                backgroundColor: 'var(--bg)',
                color: 'var(--amber)',
                fontFamily: '"Space Mono", ui-monospace, monospace',
                fontSize: '11px',
              }}
            >
              {isCollapsed ? '+' : '-'}
            </button>
          )}
          <button
            type="button"
            onClick={() => setSelectedId(node.id)}
            className="tree-node-btn"
            style={{
              padding: '8px 12px',
              border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
              backgroundColor: isSelected ? 'var(--accent)' : 'var(--surface)',
              color: isSelected ? 'var(--on-accent)' : 'var(--mint)',
              fontFamily: '"Space Mono", ui-monospace, monospace',
              fontSize: '12px',
              fontWeight: isSelected ? 700 : 400,
              textAlign: 'left',
            }}
          >
            {depth > 0 ? '→ ' : ''}
            {node.label}
          </button>
        </div>

        {hasChildren && !isCollapsed && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {node.children!.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <section
      className="container"
      style={{
        padding: '48px 0 64px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <p className="preset-micro" style={{ color: 'var(--amber)' }}>
          ROUTE / /architecture
        </p>
        <h1 className="preset-h1">System Architecture</h1>
        <p className="preset-lead" style={{ color: 'var(--sage)', maxWidth: '760px' }}>
          Explore N01&apos;s six architectural layers. Click any layer or module to inspect its
          purpose, responsibilities, inputs, outputs, and associated source modules.
        </p>
      </div>

      {/* Controls Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          backgroundColor: 'var(--surface)',
          border: '1px solid var(--border)',
          padding: '10px 14px',
          fontFamily: '"Space Mono", ui-monospace, monospace',
          fontSize: '12px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <span style={{ color: 'var(--sage)' }}>ZOOM: {Math.round(zoom * 100)}%</span>
          <button
            type="button"
            className="btn-ghost-border"
            style={{ padding: '4px 10px', fontSize: '14px' }}
            onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.1).toFixed(2))))}
          >
            -
          </button>
          <button
            type="button"
            className="btn-ghost-border"
            style={{ padding: '4px 10px', fontSize: '14px' }}
            onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
          >
            +
          </button>
          <button
            type="button"
            className="btn-ghost-border"
            style={{ padding: '4px 10px', fontSize: '14px' }}
            onClick={() => {
              setZoom(1);
              setPan({ x: 0, y: 0 });
              setCollapsed({});
            }}
          >
            Reset View
          </button>
        </div>

        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span style={{ color: 'var(--sage)' }}>PAN:</span>
          <button
            type="button"
            className="btn-ghost-border"
            style={{ padding: '4px 8px', fontSize: '14px' }}
            aria-label="Pan left"
            onClick={() => setPan((p) => ({ ...p, x: p.x - 24 }))}
          >
            ←
          </button>
          <button
            type="button"
            className="btn-ghost-border"
            style={{ padding: '4px 8px', fontSize: '14px' }}
            aria-label="Pan right"
            onClick={() => setPan((p) => ({ ...p, x: p.x + 24 }))}
          >
            →
          </button>
          <button
            type="button"
            className="btn-ghost-border"
            style={{ padding: '4px 8px', fontSize: '14px' }}
            aria-label="Pan up"
            onClick={() => setPan((p) => ({ ...p, y: p.y - 24 }))}
          >
            ↑
          </button>
          <button
            type="button"
            className="btn-ghost-border"
            style={{ padding: '4px 8px', fontSize: '14px' }}
            aria-label="Pan down"
            onClick={() => setPan((p) => ({ ...p, y: p.y + 24 }))}
          >
            ↓
          </button>
        </div>
      </div>

      {/* Tree + Inspector */}
      <div
        className="grid-2-responsive"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.95fr)',
          gap: '20px',
          alignItems: 'start',
        }}
      >
        <div
          style={{
            backgroundColor: 'var(--bg)',
            border: '1px solid var(--border)',
            padding: '20px',
            overflow: 'auto',
            minHeight: '520px',
          }}
        >
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: 'top left',
              transition: 'transform 140ms ease',
            }}
          >
            {renderNode(ARCHITECTURE_TREE)}
          </div>
        </div>

        {/* Node Inspector Panel */}
        <div
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px solid var(--mint)',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              NODE DETAILS / {selectedNode.group}
            </span>
            <h2 className="preset-h2" style={{ fontSize: '18px' }}>
              {selectedNode.label}
            </h2>
            <p className="preset-body" style={{ color: 'var(--mint)' }}>
              {selectedNode.purpose}
            </p>
          </div>

          <div
            style={{
              borderTop: '1px dashed var(--border)',
              paddingTop: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              RESPONSIBILITIES
            </span>
            {selectedNode.responsibilities.map((item) => (
              <p key={item} className="preset-body" style={{ color: 'var(--sage)' }}>
                • {item}
              </p>
            ))}
          </div>

          <div
            style={{
              borderTop: '1px dashed var(--border)',
              paddingTop: '12px',
              display: 'grid',
              gap: '10px',
            }}
          >
            <div>
              <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                INPUTS
              </span>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                {selectedNode.inputs}
              </p>
            </div>
            <div>
              <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                OUTPUTS
              </span>
              <p className="preset-body" style={{ color: 'var(--mint)' }}>
                {selectedNode.outputs}
              </p>
            </div>
          </div>

          <div
            style={{
              borderTop: '1px dashed var(--border)',
              paddingTop: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <span className="preset-micro" style={{ color: 'var(--amber)' }}>
              ASSOCIATED SOURCE MODULES
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {selectedNode.sourceModules.map((mod) => (
                <code
                  key={mod}
                  style={{
                    fontFamily: '"Space Mono", ui-monospace, monospace',
                    fontSize: '11px',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg)',
                    color: 'var(--mint)',
                    padding: '4px 8px',
                  }}
                >
                  {mod}
                </code>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
