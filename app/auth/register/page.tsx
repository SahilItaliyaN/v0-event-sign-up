import { AuthLayout } from "@/components/auth/auth-layout"
import { NameForm } from "@/components/auth/name-form"

export default function RegisterPage() {
  return (
    <AuthLayout>
      <NameForm />
    </AuthLayout>
  )
}
