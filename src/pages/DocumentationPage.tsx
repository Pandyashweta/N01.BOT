import { useState } from 'react';

export type DocCategory =
  | 'Getting Started'
  | 'System Architecture'
  | 'Technical Documentation'
  | 'API Reference'
  | 'Installation Guide'
  | 'Security Guide';

export interface PdfDocument {
  id: string;
  title: string;
  category: DocCategory;
  version: string;
  fileSize: string;
  lastUpdated: string;
  path: string;
}

const CATEGORIES: DocCategory[] = [
  'Getting Started',
  'System Architecture',
  'Technical Documentation',
  'API Reference',
  'Installation Guide',
  'Security Guide',
];

// Only register real PDF files placed in public/docs/ here.
const PDF_DOCUMENTS: PdfDocument[] = [];

export function DocumentationPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | DocCategory>('All');
  const filteredDocs =
    selectedCategory === 'All'
      ? PDF_DOCUMENTS
      : PDF_DOCUMENTS.filter((doc) => doc.category === selectedCategory);

  const [previewDoc, setPreviewDoc] = useState<PdfDocument | null>(filteredDocs[0] ?? null);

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
          ROUTE / /documentation
        </p>
        <h1 className="preset-h1">Documentation Library</h1>
        <p className="preset-lead" style={{ color: 'var(--sage)', maxWidth: '760px' }}>
          PDF specifications, architecture guides, and reference manuals organized by category.
        </p>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {(['All', ...CATEGORIES] as const).map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                const nextList =
                  cat === 'All' ? PDF_DOCUMENTS : PDF_DOCUMENTS.filter((d) => d.category === cat);
                setPreviewDoc(nextList[0] ?? null);
              }}
              style={{
                fontFamily: '"Space Mono", ui-monospace, monospace',
                fontSize: '12px',
                padding: '6px 12px',
                border: isSelected ? '1px solid var(--accent)' : '1px solid var(--border)',
                backgroundColor: isSelected ? 'var(--accent)' : 'var(--surface)',
                color: isSelected ? 'var(--on-accent)' : 'var(--sage)',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filteredDocs.length === 0 ? (
        <div
          style={{
            backgroundColor: 'var(--surface)',
            border: '1px dashed var(--border)',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <p className="preset-ui" style={{ color: 'var(--amber)' }}>
            NO PDF DOCUMENTS AVAILABLE
            {selectedCategory !== 'All' ? ` IN "${selectedCategory.toUpperCase()}"` : ''}
          </p>
          <p className="preset-body" style={{ color: 'var(--mint)', maxWidth: '720px' }}>
            No PDF files currently exist in <code>public/docs/</code>. Place verified PDF documents
            in <code>public/docs/</code> and register their metadata (title, category, version,
            updated date, file size, and path) to enable preview and download.
          </p>
          <div
            style={{
              borderTop: '1px dashed var(--border)',
              paddingTop: '12px',
              fontFamily: '"Space Mono", ui-monospace, monospace',
              fontSize: '12px',
              color: 'var(--sage)',
            }}
          >
            CATEGORIES: {CATEGORIES.join(' · ')}
          </div>
        </div>
      ) : (
        <div
          className="grid-2-responsive"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)',
            gap: '20px',
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredDocs.map((doc) => {
              const isSelected = previewDoc?.id === doc.id;
              return (
                <div
                  key={doc.id}
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: isSelected ? '1px solid var(--mint)' : '1px solid var(--border)',
                    padding: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                  }}
                >
                  <span className="preset-micro" style={{ color: 'var(--amber)' }}>
                    {doc.category}
                  </span>
                  <span className="preset-ui" style={{ color: 'var(--mint)' }}>
                    {doc.title}
                  </span>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '14px',
                      fontFamily: '"Space Mono", ui-monospace, monospace',
                      fontSize: '11px',
                      color: 'var(--sage)',
                    }}
                  >
                    <span>VERSION: {doc.version}</span>
                    <span>SIZE: {doc.fileSize}</span>
                    <span>UPDATED: {doc.lastUpdated}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ padding: '6px 14px' }}
                      onClick={() => setPreviewDoc(doc)}
                    >
                      Preview PDF
                    </button>
                    <a
                      href={doc.path}
                      download
                      className="btn-secondary"
                      style={{ padding: '6px 14px' }}
                    >
                      Download
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {previewDoc && (
            <div
              style={{
                backgroundColor: 'var(--bg)',
                border: '1px solid var(--border)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  backgroundColor: 'var(--surface)',
                  borderBottom: '1px solid var(--border)',
                  padding: '10px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span className="preset-micro" style={{ color: 'var(--mint)' }}>
                  PREVIEW / {previewDoc.title}
                </span>
                <a
                  href={previewDoc.path}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="preset-micro"
                  style={{ color: 'var(--amber)', textDecoration: 'underline' }}
                >
                  Open tab ↗
                </a>
              </div>
              <iframe
                title={previewDoc.title}
                src={previewDoc.path}
                style={{ width: '100%', height: '540px', border: 'none' }}
              />
            </div>
          )}
        </div>
      )}
    </section>
  );
}
