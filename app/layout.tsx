import type { Metadata } from 'next'
import './globals.css'
import { Sidebar } from '@/components/Sidebar'

export const metadata: Metadata = {
  title: 'AIU 人工智能协会',
  description: '华南农业大学人工智能协会官方网站',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>
        <Sidebar />
        <main className="content">
          {children}
        </main>
      </body>
    </html>
  )
}
