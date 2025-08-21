interface BrandLogoProps {
  variant?: "eventbrite" | "custom"
  brandName?: string
  brandColor?: string
  size?: "sm" | "md" | "lg"
}

const sizeClasses = {
  sm: { logo: "w-6 h-6", text: "text-lg", container: "mb-4" },
  md: { logo: "w-8 h-8", text: "text-xl", container: "mb-6" },
  lg: { logo: "w-8 h-8", text: "text-xl", container: "mb-8" },
}

export function BrandLogo({
  variant = "eventbrite",
  brandName = "eventbrite",
  brandColor = "orange-500",
  size = "lg",
}: BrandLogoProps) {
  const classes = sizeClasses[size]

  return (
    <div className={`flex items-center justify-center ${classes.container}`}>
      <div className="flex items-center space-x-2">
        <div className={`${classes.logo} bg-${brandColor} rounded flex items-center justify-center`}>
          <span className={`text-white font-bold ${classes.text}`}>{brandName.charAt(0).toUpperCase()}</span>
        </div>
        <span className={`text-${brandColor} font-bold ${classes.text}`}>{brandName}</span>
      </div>
    </div>
  )
}
