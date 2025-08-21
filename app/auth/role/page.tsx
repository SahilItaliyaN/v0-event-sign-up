"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { BrandLogo } from "@/components/ui/brand-logo"
import { createUser } from "@/lib/auth"

export default function RolePage() {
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
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      {/* Decorative orange shapes */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full opacity-20 -translate-x-1/2" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-l from-orange-300 to-orange-400 rounded-full opacity-20 translate-x-1/2" />

      {/* Main content container */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header with logo */}
        <div className="p-6 md:p-8">
          <BrandLogo size="sm" />
        </div>

        {/* Main content */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-4xl">
            {/* Welcome section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Welcome to Eventbrite!
                <span className="ml-2">👋</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                We're glad you're here! What can we help you with first?
              </p>
            </div>

            {/* Role selection cards */}
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-3xl mx-auto">
              {/* Customer Card */}
              <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 border border-gray-200 bg-white group">
                <CardContent className="p-8 text-center">
                  {/* Illustration placeholder - matching the design */}
                  <div className="mb-8">
                    <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 rounded-full bg-orange-100 flex items-center justify-center">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-orange-200 flex items-center justify-center">
                        <svg
                          className="w-8 h-8 md:w-10 md:h-10 text-orange-600"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">Find an experience</h3>

                  <Button
                    onClick={() => handleRoleSelect("customer")}
                    disabled={isLoading}
                    variant="outline"
                    className="w-full h-12 text-base font-medium border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                  >
                    Tell us what you love
                  </Button>
                </CardContent>
              </Card>

              {/* Organizer Card */}
              <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 border border-gray-200 bg-white group">
                <CardContent className="p-8 text-center">
                  {/* Illustration placeholder - matching the design */}
                  <div className="mb-8">
                    <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 rounded-full bg-orange-100 flex items-center justify-center">
                      <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-orange-200 flex items-center justify-center">
                        <svg
                          className="w-8 h-8 md:w-10 md:h-10 text-orange-600"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6">Organize an event</h3>

                  <Button
                    onClick={() => handleRoleSelect("organizer")}
                    disabled={isLoading}
                    variant="outline"
                    className="w-full h-12 text-basie font-medium border-2 border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                  >
                    Plan your best event ever
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
