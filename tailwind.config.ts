import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 使用 CSS 变量，保持与原设计一致
        primary: 'var(--icon)',
        'bg-primary': 'var(--bg)',
        'bg-sidebar': 'var(--sidebar-bg)',
        'text-primary': 'var(--text)',
      },
    },
  },
  plugins: [],
}

export default config
