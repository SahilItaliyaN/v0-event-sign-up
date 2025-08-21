"use client"

import type React from "react"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EventbriteLogo } from "./eventbrite-logo"

export function NameForm() {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get("email") || ""

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!firstName || !lastName) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Navigate to role selection with user data
    router.push(
      `/auth/role?email=${encodeURIComponent(email)}&firstName=${encodeURIComponent(firstName)}&lastName=${encodeURIComponent(lastName)}`,
    )
    setIsLoading(false)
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
              onClick={() => router.push("/auth")}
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
