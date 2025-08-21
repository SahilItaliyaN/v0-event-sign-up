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
        <div className="flex-1 flex items-center justify-center p-4 mb-10">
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
                        <img src="https://cdn-icons-png.flaticon.com/512/8541/8541284.png" alt="organizer" className="w-12 h-12" />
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
                        <img src="https://static.thenounproject.com/png/organizer-icon-3293624-512.png" alt="organizer" className="w-12 h-12" />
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
