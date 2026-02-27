import fs from 'fs'
import path from 'path'
import { notFound } from 'next/navigation'
import { MarkdownViewer } from '@/components/MarkdownViewer'

// 从 public/docs 读取文档列表
function getDocsList() {
  const docsDir = path.join(process.cwd(), 'public', 'docs')
  if (!fs.existsSync(docsDir)) {
    return []
  }

  const files = fs.readdirSync(docsDir).filter(f => f.toLowerCase().endsWith('.md'))
  return files.map(f => f.replace('.md', ''))
}

// 静态生成所有项目页面
export async function generateStaticParams() {
  const slugs = getDocsList()
  return slugs.map(slug => ({ slug }))
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const filePath = path.join(process.cwd(), 'public', 'docs', `${params.slug}.md`)

  if (!fs.existsSync(filePath)) {
    notFound()
  }

  const content = fs.readFileSync(filePath, 'utf-8')

  return (
    <div className="project-detail-page">
      <main className="main">
        <MarkdownViewer content={content} />
      </main>

      <style jsx>{`
        .project-detail-page {
          display: block;
          max-width: 1200px;
          margin: 12px auto;
          padding: 0 16px;
        }

        .main {
          display: flex;
          justify-content: center;
        }

        .main :global(.markdown-body) {
          background: var(--sidebar-bg);
          padding: 24px;
          border: 1px solid #eaecef;
          border-radius: 12px;
          min-height: 82vh;
          width: 100%;
          max-width: 920px;
          color: var(--text);
        }

        /* 深色模式适配 */
        @media (prefers-color-scheme: dark) {
          .main :global(.markdown-body) {
            background: #0b1220;
            border-color: #1f2937;
            color: var(--text);
          }

          .main :global(.markdown-body a) {
            color: #93c5fd;
          }

          .main :global(.markdown-body h1),
          .main :global(.markdown-body h2),
          .main :global(.markdown-body h3) {
            color: #f3f4f6;
          }

          .main :global(.markdown-body blockquote) {
            color: #cbd5e1;
            border-left-color: #334155;
            background: #0f172a;
          }

          .main :global(.markdown-body code),
          .main :global(.markdown-body pre) {
            background: #0f172a;
            border-color: #1f2937;
          }

          .main :global(.hljs) {
            background: #0f172a;
            color: #e5e7eb;
          }
        }
      `}</style>
    </div>
  )
}
