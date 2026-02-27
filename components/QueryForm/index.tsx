'use client'

import { useState } from 'react'

interface QueryResult {
  status: string
  department?: string
  name?: string
  mobile?: string
  firstChoice?: string
}

export function QueryForm() {
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<QueryResult | null>(null)
  const [message, setMessage] = useState('')

  async function handleQuery() {
    if (!keyword.trim()) {
      setMessage('请输入姓名或手机号')
      return
    }

    setLoading(true)
    setMessage('')
    setResult(null)

    try {
      const res = await fetch(`/api/query?${encodeURIComponent(keyword.includes('@') || !isNaN(Number(keyword)) ? 'mobile' : 'name')}=${encodeURIComponent(keyword)}`)
      const data = await res.json()

      if (data.success) {
        if (data.data) {
          setResult(data.data)
        } else {
          setMessage('未找到相关报名记录')
        }
      } else {
        setMessage('查询失败：' + data.errMsg)
      }
    } catch (error: any) {
      setMessage('查询失败：' + error.message)
    } finally {
      setLoading(false)
    }
  }

  function getStatusDisplay(status: string) {
    const statusMap: Record<string, { text: string; color: string }> = {
      'pending': { text: '待审核', color: '#f59e0b' },
      'interview': { text: '待面试', color: '#3b82f6' },
      'admitted': { text: '已录取', color: '#10b981' },
      'rejected': { text: '未录取', color: '#ef4444' },
    }
    return statusMap[status] || { text: status, color: '#6b7280' }
  }

  const statusInfo = result ? getStatusDisplay(result.status) : null

  return (
    <div className="card">
      <div className="header">录取查询</div>

      <div className="search-box">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="请输入姓名或手机号"
          onKeyDown={(e) => e.key === 'Enter' && handleQuery()}
        />
        <button onClick={handleQuery} disabled={loading}>
          {loading ? '查询中...' : '查询'}
        </button>
      </div>

      {message && (
        <div className={`message ${message.includes('未找到') ? 'info' : 'error'}`}>
          {message}
        </div>
      )}

      {result && (
        <div className="result">
          <h3>查询结果</h3>
          <div className="result-card">
            <div className="result-item">
              <span className="label">姓名：</span>
              <span className="value">{result.name || '未知'}</span>
            </div>
            <div className="result-item">
              <span className="label">手机号：</span>
              <span className="value">{result.mobile || '未知'}</span>
            </div>
            <div className="result-item">
              <span className="label">部门：</span>
              <span className="value">{result.department || result.firstChoice || '未知'}</span>
            </div>
            <div className="result-item">
              <span className="label">状态：</span>
              <span
                className="value status"
                style={{ backgroundColor: statusInfo?.color }}
              >
                {statusInfo?.text}
              </span>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .card {
          width: 100%;
          max-width: 600px;
          margin: 40px auto;
          background: var(--sidebar-bg);
          border-radius: 16px;
          box-shadow: 0 20px 50px rgba(0,0,0,.1);
          border: 1px solid #e5e7eb;
          overflow: hidden;
        }

        .header {
          padding: 18px 22px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: #fff;
          font-size: 18px;
          font-weight: 700;
          text-align: center;
        }

        .search-box {
          padding: 22px;
          display: flex;
          gap: 12px;
        }

        .search-box input {
          flex: 1;
          padding: 12px 14px;
          border: 1px solid #d1d5db;
          border-radius: 10px;
          font-size: 14px;
          outline: none;
        }

        .search-box input:focus {
          border-color: #818cf8;
          box-shadow: 0 0 0 3px rgba(99,102,241,.15);
        }

        .search-box button {
          padding: 12px 20px;
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: #fff;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-size: 14px;
        }

        .search-box button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .message {
          margin: 0 22px 12px;
          padding: 12px;
          border-radius: 10px;
          font-size: 14px;
          text-align: center;
        }

        .message.error {
          background: #fee2e2;
          color: #991b1b;
        }

        .message.info {
          background: #dbeafe;
          color: #1e40af;
        }

        .result {
          padding: 0 22px 22px;
        }

        .result h3 {
          margin: 0 0 16px;
          font-size: 16px;
          color: var(--text);
        }

        .result-card {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 16px;
        }

        .result-item {
          display: flex;
          padding: 8px 0;
          border-bottom: 1px solid #e5e7eb;
        }

        .result-item:last-child {
          border-bottom: none;
        }

        .label {
          font-weight: 600;
          color: #374151;
          min-width: 80px;
        }

        .value {
          color: #6b7280;
          flex: 1;
        }

        .status {
          color: #fff !important;
          padding: 4px 12px;
          border-radius: 20px;
          font-size: 12px;
        }

        @media (prefers-color-scheme: dark) {
          .card {
            background: var(--sidebar-bg);
            border-color: #1f2937;
          }

          .search-box input {
            background: #1f2937;
            border-color: #374151;
            color: var(--text);
          }

          .result-card {
            background: #1f2937;
            border-color: #374151;
          }

          .label {
            color: var(--text);
          }

          .value {
            color: #9ca3af;
          }
        }
      `}</style>
    </div>
  )
}
