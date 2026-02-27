export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="card">
        <h1>AIU 人工智能协会</h1>
        <p>华南农业大学人工智能协会官方网站</p>
      </div>

      <style jsx>{`
        .about-page {
          padding: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .card {
          background: var(--sidebar-bg);
          border-radius: 16px;
          padding: 40px;
          box-shadow: 0 10px 30px var(--shadow);
          text-align: center;
        }

        h1 {
          font-size: 36px;
          margin-bottom: 16px;
          color: var(--text);
        }

        p {
          font-size: 18px;
          color: var(--text);
          opacity: 0.8;
        }
      `}</style>
    </div>
  )
}
