"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { createUser } from "@/lib/auth"

export function RoleSelection() {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()

  const email = searchParams.get("email") || ""
  const firstName = searchParams.get("firstName") || ""
  const lastName = searchParams.get("lastName") || ""
  const password = searchParams.get("password") || ""

  const handleRoleSelect = async (role: "customer" | "organizer") => {
    setIsLoading(true)

    // Create user in mock database
    createUser({
      email,
      password,
      firstName,
      lastName,
      role,
    })

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Redirect based on role
    if (role === "customer") {
      router.push("/home")
    } else {
      router.push("/organizer/dashboard")
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      {/* Background with decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="absolute top-20 left-10 w-32 h-32 bg-orange-200 rounded-full opacity-60"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-200 rounded-full opacity-60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-orange-500 font-bold text-xl">eventbrite</span>
            </div>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-4">Welcome to Eventbrite! 👋</h1>
          <p className="text-xl text-gray-600">We're glad you're here! What can we help you with first?</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {/* Customer Card */}
          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-orange-200">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Find an experience</h3>

              <Button
                onClick={() => handleRoleSelect("customer")}
                disabled={isLoading}
                variant="outline"
                className="w-full h-12 text-base font-medium border-2 hover:bg-gray-50"
              >
                Tell us what you love
              </Button>
            </CardContent>
          </Card>

          {/* Organizer Card */}
          <Card className="cursor-pointer hover:shadow-lg transition-shadow border-2 hover:border-orange-200">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Organize an event</h3>

              <Button
                onClick={() => handleRoleSelect("organizer")}
                disabled={isLoading}
                variant="outline"
                className="w-full h-12 text-base font-medium border-2 hover:bg-gray-50"
              >
                Plan your best event ever
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
