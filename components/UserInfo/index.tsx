'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

export function UserInfo() {
  const [username, setUsername] = useState('未登录')
  const router = useRouter()

  useEffect(() => {
    const loadSession = () => {
      try {
        const session = localStorage.getItem('aiu_session')
        if (session) {
          const data = JSON.parse(session)
          setUsername(data.username || '未登录')
        }
      } catch (e) {
        console.error('Failed to load session:', e)
      }
    }

    loadSession()
  }, [])

  function handleLogout() {
    localStorage.removeItem('aiu_session')
    localStorage.removeItem('aiu_chat_history')
    setUsername('未登录')
    router.push('/about')
  }

  return (
    <div className="user-page">
      <div className="card">
        <h1>个人中心</h1>

        <div className="info">
          <div className="info-item">
            <span className="label">用户名：</span>
            <span className="value">{username}</span>
          </div>
        </div>

        <button onClick={handleLogout} className="logout-btn">
          退出登录
        </button>
      </div>

      <style jsx>{`
        .user-page {
          padding: 20px;
          max-width: 600px;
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
          font-size: 28px;
          margin-bottom: 32px;
          color: var(--text);
        }

        .info {
          margin-bottom: 24px;
        }

        .info-item {
          padding: 12px;
          background: var(--bg);
          border-radius: 10px;
          margin-bottom: 12px;
        }

        .label {
          font-weight: 600;
          color: var(--text);
        }

        .value {
          color: var(--text);
          margin-left: 8px;
        }

        .logout-btn {
          padding: 12px 24px;
          background: linear-gradient(135deg, #f43f5e, #8b5cf6);
          color: #fff;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-size: 16px;
          box-shadow: 0 4px 10px rgba(139,92,246,.25);
        }

        .logout-btn:hover {
          filter: brightness(1.1);
        }
      `}</style>
    </div>
  )
}
