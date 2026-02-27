import { notFound } from 'next/navigation'

const departmentInfo: Record<string, { title: string; description: string }> = {
  operations: {
    title: '运营部',
    description: '负责协会日常运营、活动策划和团队协调工作。'
  },
  technology: {
    title: '创智部',
    description: '专注于技术研发、项目实践和技术分享活动。'
  },
  outreach: {
    title: '外联部',
    description: '负责对外交流、赞助洽谈和校企合作。'
  },
  publicity: {
    title: '宣传部',
    description: '负责协会宣传、新媒体运营和视觉设计。'
  },
}

export default function DepartmentDetailPage({ params }: { params: { slug: string } }) {
  const dept = departmentInfo[params.slug]

  if (!dept) {
    notFound()
  }

  return (
    <div className="department-detail-page">
      <div className="card">
        <h1>{dept.title}</h1>
        <p>{dept.description}</p>
        <p>更多详情敬请期待...</p>
      </div>

      <style jsx>{`
        .department-detail-page {
          padding: 20px;
          max-width: 800px;
          margin: 0 auto;
        }

        .card {
          background: var(--sidebar-bg);
          border-radius: 16px;
          padding: 40px;
          box-shadow: 0 10px 30px var(--shadow);
        }

        h1 {
          font-size: 32px;
          margin-bottom: 20px;
          color: var(--text);
        }

        p {
          font-size: 16px;
          line-height: 1.6;
          color: var(--text);
          margin-bottom: 12px;
        }
      `}</style>
    </div>
  )
}
