'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { href: '/departments', icon: '极简风介绍图标.png', label: '部门介绍' },
  { href: '/projects', icon: '极简项目图标.png', label: '项目展示' },
  { href: '/chat', icon: '极简聊天图标.png', label: '答疑解惑' },
  { href: '/signup', icon: '报名图标.png', label: '报名入口' },
  { href: '/query', icon: '录取查询图标.png', label: '录取查询' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <nav className="shell">
      <ul className="nav">
        {/* Logo - 协会介绍 */}
        <li className={pathname === '/about' ? 'active' : ''}>
          <Link href="/about">
            <div className="icon">
              <div className="imageBox">
                {/* 使用 img 标签替代 next/image，避免配置问题 */}
                <img src="/photo/AIU会标.png" alt="AIU" />
              </div>
            </div>
            <div className="text">协会介绍</div>
          </Link>
        </li>

        {/* 导航项 */}
        {navItems.map((item) => (
          <li key={item.href} className={pathname === item.href ? 'active' : ''}>
            <Link href={item.href}>
              <div className="icon">
                <img src={`/photo/${item.icon}`} alt={item.label} />
              </div>
              <div className="text">{item.label}</div>
            </Link>
          </li>
        ))}

        {/* 用户信息 */}
        <li id="account-item">
          <Link href="/user">
            <div className="icon">
              <img src="/photo/账户图标.png" alt="账户" />
            </div>
            <div className="text">个人中心</div>
          </Link>
        </li>
      </ul>

      <style jsx>{`
        .shell {
          position: fixed;
          left: 0;
          top: 0;
          bottom: 0;
          width: 84px;
          background: linear-gradient(180deg, rgba(255,255,255,.04), rgba(255,255,255,0)), var(--sidebar-bg);
          z-index: 9999;
          padding-left: 10px;
          overflow: hidden;
          box-shadow: 4px 0 20px var(--shadow);
          border-right: 1px solid var(--glass-border);
          transition: width .5s;
        }

        .shell:hover {
          width: 300px;
        }

        .shell ul {
          position: relative;
          height: 100vh;
        }

        .shell ul li {
          position: relative;
          padding: 5px;
        }

        .active {
          background: var(--active-bg);
          border-top-left-radius: 50px;
          border-bottom-left-radius: 50px;
        }

        .active::before {
          content: "";
          position: absolute;
          top: -30px;
          right: 0;
          width: 30px;
          height: 30px;
          border-bottom-right-radius: 25px;
          box-shadow: 5px 5px 0 5px var(--active-bg);
          background: transparent;
        }

        .active::after {
          content: "";
          position: absolute;
          bottom: -30px;
          right: 0;
          width: 30px;
          height: 30px;
          border-top-right-radius: 25px;
          box-shadow: 5px -5px 0 5px var(--active-bg);
          background: transparent;
        }

        .shell ul li a {
          position: relative;
          display: flex;
          white-space: nowrap;
        }

        .icon {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: 60px;
          padding-left: 10px;
          height: 70px;
          color: var(--icon);
          transition: 0.5s;
        }

        .icon img {
          width: 36px;
          height: 36px;
          object-fit: cover;
        }

        .imageBox {
          position: relative;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          overflow: hidden;
        }

        .imageBox img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .active a .icon::before {
          content: "";
          position: absolute;
          inset: 5px;
          width: 60px;
          background: var(--sidebar-bg);
          border-radius: 50%;
          transition: 0.5s;
          border: 7px solid var(--active-ring);
          box-sizing: border-box;
        }

        .text {
          position: relative;
          height: 70px;
          display: flex;
          align-items: center;
          font-size: 20px;
          color: var(--text);
          padding-left: 15px;
          text-transform: uppercase;
          letter-spacing: 2px;
          transition: 0.5s;
        }

        .shell ul li:hover a .text {
          color: #ffa117;
        }

        #account-item {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 160px;
        }
      `}</style>
    </nav>
  )
}
