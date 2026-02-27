import { redirect } from 'next/navigation'

export default function HomePage() {
  // 首页重定向到协会介绍页（对应原 #home 路由）
  redirect('/about')
}
