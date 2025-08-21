import { AuthLayout } from "@/components/auth/auth-layout"
import { EmailInputForm } from "@/components/auth/email-input-form"

export default function AuthPage() {
  return (
    <AuthLayout>
      <EmailInputForm />
    </AuthLayout>
  )
}
