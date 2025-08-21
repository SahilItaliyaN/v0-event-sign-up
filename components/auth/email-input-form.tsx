"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EventbriteLogo } from "./eventbrite-logo"
import { OAuthButtons } from "./oauth-buttons"

export function EmailInputForm() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Navigate to password page with email
    router.push(`/auth/password?email=${encodeURIComponent(email)}`)
    setIsLoading(false)
  }

  const handleOAuthLogin = (provider: string) => {
    console.log(`Login with ${provider}`)
    // Implement OAuth logic here
  }

  return (
    <div>
      <EventbriteLogo />

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome!</h1>
        <p className="text-lg text-gray-600">What's your email?</p>
      </div>

      <form onSubmit={handleContinue} className="space-y-6">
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
          className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-base"
          disabled={isLoading || !email}
        >
          {isLoading ? "Loading..." : "Continue"}
        </Button>
      </form>

      <div className="mt-8">
        <OAuthButtons
          onGoogleClick={() => handleOAuthLogin("Google")}
          onAppleClick={() => handleOAuthLogin("Apple")}
          onFacebookClick={() => handleOAuthLogin("Facebook")}
        />
      </div>

      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          By clicking Continue or the Apple, Google, or Facebook icons, you agree to Eventbrite's{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>

      <div className="mt-6 text-center">
        <a href="#" className="text-blue-600 hover:underline text-sm">
          Need help finding your tickets?
        </a>
      </div>
    </div>
  )
}
