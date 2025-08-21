"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EventbriteLogo } from "./eventbrite-logo"
import { findUserByEmail, validatePassword } from "@/lib/auth"

export function PasswordForm() {
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get("email") || ""

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!password) return

    setIsLoading(true)
    setError("")

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const user = findUserByEmail(email)

    if (user && validatePassword(email, password)) {
      // User exists and password is correct - redirect to home
      router.push("/home")
    } else if (user && !validatePassword(email, password)) {
      // User exists but wrong password
      setError("Incorrect password. Please try again.")
    } else {
      // User doesn't exist - redirect to registration
      router.push(`/auth/register?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`)
    }

    setIsLoading(false)
  }

  const handleEditEmail = () => {
    router.push("/auth")
  }

  return (
    <div>
      <EventbriteLogo />

      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Let's set up your account</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="email" className="sr-only">
            Email
          </Label>
          <div className="flex items-center space-x-2">
            <Input id="email" type="email" value={email} readOnly className="h-12 text-base bg-gray-50" />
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
          className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-base"
          disabled={isLoading || !password}
        >
          {isLoading ? "Loading..." : "Continue"}
        </Button>
      </form>

      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          By clicking Continue, you agree to Eventbrite's{" "}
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
    </div>
  )
}
