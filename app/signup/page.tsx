import { SignupForm } from '@/components/SignupForm'

export const metadata = {
  title: '报名入口 - AIU 人工智能协会',
}

export default function SignupPage() {
  return (
    <div className="signup-page">
      <SignupForm />
    </div>
  )
}
