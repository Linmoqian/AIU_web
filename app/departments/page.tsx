import Link from 'next/link'

const departments = [
  {
    name: '运营部',
    image: '/photo/运营部logo.webp',
    slug: 'operations'
  },
  {
    name: '创智部',
    image: '/photo/创智部logo.webp',
    slug: 'technology'
  },
  {
    name: '外联部',
    image: '/photo/外联部logo.png',
    slug: 'outreach'
  },
  {
    name: '宣传部',
    image: '/photo/宣传部logo.webp',
    slug: 'publicity'
  },
]

export default function DepartmentsPage() {
  return (
    <div className="departments-page">
      <div className="container">
        {departments.map((dept) => (
          <Link
            key={dept.slug}
            href={`/departments/${dept.slug}`}
            className="box"
          >
            <img src={dept.image} alt={dept.name} />
            <span>{dept.name}</span>
          </Link>
        ))}
      </div>

      <style jsx>{`
        .departments-page {
          width: 100%;
          min-height: 100vh;
          background: #000 url('/photo/星空.png') center/cover fixed no-repeat;
        }

        .container {
          display: flex;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 16px 24px;
          box-sizing: border-box;
          min-height: 88vh;
          gap: 24px;
        }

        .box {
          flex: 1;
          overflow: hidden;
          transition: 0.5s;
          margin: 0;
          box-shadow: 0 14px 40px rgba(0,0,0,.35);
          line-height: 0;
          border-radius: 14px;
          position: relative;
          border: 1px solid rgba(255,255,255,.12);
          transform: scale(0.96);
          cursor: pointer;
          text-decoration: none;
        }

        .box > img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s;
          display: block;
          filter: brightness(0.95) saturate(1.05);
        }

        .box::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 45%);
          pointer-events: none;
        }

        .box > span {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          padding: 12px 16px;
          text-align: center;
          font-size: clamp(16px, 2.2vh, 22px);
          line-height: 1.4;
          color: #fff;
          letter-spacing: 0.5px;
          text-shadow: 0 2px 8px rgba(0,0,0,.6);
          background: transparent;
        }

        .box:hover {
          flex: 1 1 50%;
          transform: scale(1);
        }

        .box:hover > img {
          width: 100%;
          height: 100%;
          filter: saturate(1.05);
        }

        @media (max-width: 900px) {
          .container {
            padding: 12px;
            height: auto;
            flex-direction: column;
            gap: 12px;
          }

          .box {
            margin: 0;
            height: 42vh;
            border-radius: 12px;
          }

          .box > img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }

          .box > span {
            font-size: 18px;
            padding: 10px 12px;
          }

          .box:hover {
            flex: 1;
          }

          .box:hover > img {
            width: 100%;
            height: 100%;
          }
        }
      `}</style>
    </div>
  )
}
