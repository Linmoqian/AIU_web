import Link from 'next/link'

// 临时项目列表，后续可以从 docs.json 读取
const projects = [
  { title: '看这里', slug: '1' },
  { title: '手写数字识别', slug: '2' },
]

export default function ProjectsPage() {
  return (
    <div className="projects-page">
      <aside className="side">
        <h3>选择项目</h3>
        <div className="doc-list">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="doc-item"
            >
              {project.title}
            </Link>
          ))}
        </div>
      </aside>
      <main className="main">
        <div className="markdown-body placeholder">
          请从左侧选择一个项目文档
        </div>
      </main>

      <style jsx>{`
        .projects-page {
          display: block;
          max-width: 1200px;
          margin: 12px auto;
          padding: 0 16px;
        }

        .side {
          width: min(25vw, 280px);
          background: var(--sidebar-bg);
          border: 1px dashed #cbd5e1;
          border-radius: 12px;
          padding: 12px;
          position: fixed;
          right: 2vw;
          top: 16px;
          z-index: 5;
        }

        .side h3 {
          margin: 4px 0 8px;
          text-align: center;
          font-size: 14px;
          color: var(--text);
        }

        .doc-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
          max-height: calc(100vh - 120px);
          overflow: auto;
        }

        .doc-item {
          padding: 10px 12px;
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          cursor: pointer;
          font-size: 14px;
          color: var(--text);
          text-decoration: none;
          transition: all 0.2s;
        }

        .doc-item:hover {
          background: #eef2ff;
          border-color: #c7d2fe;
        }

        .main {
          display: flex;
          justify-content: center;
          margin-right: 26vw;
        }

        .markdown-body {
          background: var(--sidebar-bg);
          padding: 24px;
          border: 1px solid #eaecef;
          border-radius: 12px;
          min-height: 82vh;
          width: 100%;
          max-width: 920px;
        }

        .placeholder {
          color: #57606a;
          padding: 16px;
          text-align: center;
        }

        @media (max-width: 960px) {
          .projects-page {
            max-width: 100%;
          }

          .side {
            position: static;
            width: auto;
            margin: 8px 0 12px;
          }

          .main {
            margin-right: 0;
          }
        }

        @media (prefers-color-scheme: dark) {
          .side {
            background: var(--sidebar-bg);
            border-color: #334155;
          }

          .side h3 {
            color: var(--text);
          }

          .doc-item {
            background: #0b1220;
            border-color: #1f2937;
            color: var(--text);
          }

          .doc-item:hover {
            background: #111827;
            border-color: #334155;
          }

          .markdown-body {
            background: #0b1220;
            border-color: #1f2937;
          }
        }
      `}</style>
    </div>
  )
}
