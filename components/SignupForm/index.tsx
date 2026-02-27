'use client'

import { useState } from 'react'

interface FormData {
  name: string
  mobile: string
  wechat: string
  gender: string
  birth: string
  college: string
  grade: string
  majorClass: string
  firstChoice: string
  secondChoice: string
  adjustable: boolean
  intro: string
}

export function SignupForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    mobile: '',
    wechat: '',
    gender: '',
    birth: '',
    college: '',
    grade: '',
    majorClass: '',
    firstChoice: '',
    secondChoice: '',
    adjustable: false,
    intro: ''
  })
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    setMessage('')

    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const result = await res.json()

      if (result.success) {
        setMessage('✅ 报名已提交，请留意面试时间')
        // 保存到 localStorage
        localStorage.setItem('aiu_apply_form', JSON.stringify({
          ...formData,
          submittedAt: Date.now()
        }))
      } else {
        setMessage('❌ 提交失败：' + result.errMsg)
      }
    } catch (error: any) {
      setMessage('❌ 提交失败：' + error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="card">
        <div className="header">
          协会报名表
          <span id="status" className="status">
            {submitting ? '提交中...' : '未提交'}
          </span>
        </div>

        {message && (
          <div className={`message ${message.startsWith('✅') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid">
            <div className="field">
              <label htmlFor="name">姓名 *</label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="wechat">微信号</label>
              <input
                id="wechat"
                type="text"
                value={formData.wechat}
                onChange={(e) => setFormData({ ...formData, wechat: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="gender">性别</label>
              <select
                id="gender"
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
              >
                <option value="">请选择</option>
                <option value="男">男</option>
                <option value="女">女</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="mobile">手机号 *</label>
              <input
                id="mobile"
                type="tel"
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="college">学院 *</label>
              <input
                id="college"
                type="text"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="grade">年级 *</label>
              <select
                id="grade"
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                required
              >
                <option value="">请选择</option>
                <option value="21级">21级</option>
                <option value="22级">22级</option>
                <option value="23级">23级</option>
                <option value="24级">24级</option>
                <option value="25级">25级</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="majorClass">专业班级</label>
              <input
                id="majorClass"
                type="text"
                value={formData.majorClass}
                onChange={(e) => setFormData({ ...formData, majorClass: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="birth">出生日期</label>
              <input
                id="birth"
                type="date"
                value={formData.birth}
                onChange={(e) => setFormData({ ...formData, birth: e.target.value })}
              />
            </div>

            <div className="field">
              <label htmlFor="first">第一志愿 *</label>
              <select
                id="first"
                value={formData.firstChoice}
                onChange={(e) => setFormData({ ...formData, firstChoice: e.target.value })}
                required
              >
                <option value="">请选择</option>
                <option value="创智部">创智部</option>
                <option value="外联部">外联部</option>
                <option value="宣传部">宣传部</option>
                <option value="运营部">运营部</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="second">第二志愿</label>
              <select
                id="second"
                value={formData.secondChoice}
                onChange={(e) => setFormData({ ...formData, secondChoice: e.target.value })}
              >
                <option value="">请选择</option>
                <option value="创智部">创智部</option>
                <option value="外联部">外联部</option>
                <option value="宣传部">宣传部</option>
                <option value="运营部">运营部</option>
              </select>
            </div>

            <div className="field row-span-2">
              <label htmlFor="intro">个人简介</label>
              <textarea
                id="intro"
                value={formData.intro}
                onChange={(e) => setFormData({ ...formData, intro: e.target.value })}
                placeholder="请简单介绍你自己，为什么想加入协会..."
              />
            </div>

            <div className="field">
              <label>
                <input
                  type="checkbox"
                  checked={formData.adjustable}
                  onChange={(e) => setFormData({ ...formData, adjustable: e.target.checked })}
                />
                <span>服从调剂</span>
              </label>
            </div>
          </div>

          <div className="actions">
            <button type="button" className="secondary" onClick={() => setFormData({
              name: '', mobile: '', wechat: '', gender: '', birth: '',
              college: '', grade: '', majorClass: '', firstChoice: '',
              secondChoice: '', adjustable: false, intro: ''
            })}>
              重置
            </button>
            <button type="submit" className="primary" disabled={submitting}>
              {submitting ? '提交中...' : '提交报名'}
            </button>
          </div>
        </form>
      </div>

      <style jsx>{`
        .card {
          width: 100%;
          max-width: 900px;
          margin: 0 auto;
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
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .status {
          font-size: 12px;
          padding: 6px 10px;
          border-radius: 999px;
          background: rgba(255,255,255,.2);
          border: 1px solid rgba(255,255,255,.45);
        }

        .message {
          padding: 12px 22px;
          margin: 0;
          font-size: 14px;
        }

        .message.success {
          background: #d1fae5;
          color: #065f46;
        }

        .message.error {
          background: #fee2e2;
          color: #991b1b;
        }

        form {
          padding: 22px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        label {
          color: #374151;
          font-size: 14px;
        }

        input[type="text"],
        input[type="tel"],
        input[type="date"],
        select,
        textarea {
          width: 100%;
          border: 1px solid #d1d5db;
          border-radius: 10px;
          padding: 12px 14px;
          font-size: 14px;
          outline: none;
          background: #fff;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        textarea {
          min-height: 120px;
          resize: vertical;
        }

        input:focus,
        select:focus,
        textarea:focus {
          border-color: #818cf8;
          box-shadow: 0 0 0 3px rgba(99,102,241,.15);
        }

        .field input[type="checkbox"] {
          width: auto;
          margin-right: 8px;
        }

        .field label span {
          display: flex;
          align-items: center;
        }

        .row-span-2 {
          grid-column: 1 / -1;
        }

        .actions {
          margin-top: 16px;
          display: flex;
          gap: 12px;
          justify-content: flex-end;
        }

        button {
          padding: 12px 20px;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          font-size: 14px;
        }

        .primary {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: #fff;
          box-shadow: 0 10px 20px rgba(102,126,234,.25);
        }

        .primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .secondary {
          background: #f3f4f6;
          color: #111827;
        }

        @media (max-width: 720px) {
          .grid {
            grid-template-columns: 1fr;
          }
        }

        @media (prefers-color-scheme: dark) {
          .card {
            background: var(--sidebar-bg);
            border-color: #1f2937;
          }

          label {
            color: var(--text);
          }

          input,
          select,
          textarea {
            background: #1f2937;
            border-color: #374151;
            color: var(--text);
          }

          .secondary {
            background: #374151;
            color: var(--text);
          }
        }
      `}</style>
    </>
  )
}
