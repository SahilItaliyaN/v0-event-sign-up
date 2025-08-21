"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { BrandLogo } from "@/components/ui/brand-logo"
import { SocialAuthButtons } from "@/components/ui/social-auth-buttons"
import { PrivacyPolicyText } from "@/components/ui/privacy-policy-text"
import { AuthFormLayout } from "@/components/auth/auth-form-layout"
import { findUserByEmail, validatePassword } from "@/lib/auth"

type AuthStep = "email" | "password" | "register"

export default function AuthPage() {
  const [step, setStep] = useState<AuthStep>("email")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()

  const handleEmailContinue = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    setStep("password")
    setIsLoading(false)
  }

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!password) return

    setIsLoading(true)
    setError("")
    await new Promise((resolve) => setTimeout(resolve, 500))

    const user = findUserByEmail(email)

    if (user && validatePassword(email, password)) {
      router.push("/home")
    } else if (user && !validatePassword(email, password)) {
      setError("Incorrect password. Please try again.")
    } else {
      setStep("register")
    }

    setIsLoading(false)
  }

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName || !lastName) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 500))
    router.push(
      `/auth/role?email=${encodeURIComponent(email)}&firstName=${encodeURIComponent(firstName)}&lastName=${encodeURIComponent(lastName)}`,
    )
    setIsLoading(false)
  }

  const handleSocialAuth = (provider: string) => {
    console.log(`Login with ${provider}`)
  }

  const handleEditEmail = () => {
    setStep("email")
    setPassword("")
    setError("")
  }

  return (
    <AuthFormLayout>
      <BrandLogo />

      {step === "email" && (
        <>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome!</h1>
            <p className="text-lg text-gray-600">What's your email?</p>
          </div>

          <form onSubmit={handleEmailContinue} className="space-y-6">
            <div>
              <Label htmlFor="email" className="sr-only">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-[#7c3aed] via-[#7c3aed] to-[#5f2bd4]  text-white font-semibold text-base"
              
              disabled={isLoading || !email}
            >
              {isLoading ? "Loading..." : "Continue"}
            </Button>
          </form>

          <div className="mt-8">
            <SocialAuthButtons
              providers={["apple", "google", "facebook"]}
              onProviderClick={handleSocialAuth}
              size="lg"
            />
          </div>

          <PrivacyPolicyText showHelpLink={true} />
        </>
      )}

      {step === "password" && (
        <>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Let's set up your account</h1>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email-display" className="sr-only">
                Email
              </Label>
              <div className="flex items-center space-x-2">
                <Input id="email-display" type="email" value={email} readOnly className="h-12 text-base bg-gray-50" />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleEditEmail}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Edit
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="sr-only">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            {error && <div className="text-red-600 text-sm text-center">{error}</div>}

            <Button
              type="submit"
              className="w-full h-12 bg-gradient-to-r from-[#7c3aed] via-[#7c3aed] to-[#5f2bd4] text-white font-semibold text-base"
              disabled={isLoading || !password}
            >
              {isLoading ? "Loading..." : "Continue"}
            </Button>
          </form>

          <PrivacyPolicyText />
        </>
      )}

      {step === "register" && (
        <>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Let's set up your account</h1>
          </div>

          <form onSubmit={handleRegistrationSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email-display-reg" className="sr-only">
                Email
              </Label>
              <div className="flex items-center space-x-2">
                <Input
                  id="email-display-reg"
                  type="email"
                  value={email}
                  readOnly
                  className="h-12 text-base bg-gray-50"
                />
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleEditEmail}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  Edit
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="firstName" className="sr-only">
                First name
              </Label>
              <Input
                id="firstName"
                type="text"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            <div>
              <Label htmlFor="lastName" className="sr-only">
                Last name
              </Label>
              <Input
                id="lastName"
                type="text"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-12 text-base"
                required
              />
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-base"
              disabled={isLoading || !firstName || !lastName}
            >
              {isLoading ? "Loading..." : "Continue"}
            </Button>
          </form>

          <PrivacyPolicyText />
        </>
      )}
    </AuthFormLayout>
  )
}
