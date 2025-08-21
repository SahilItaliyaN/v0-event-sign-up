interface PrivacyPolicyTextProps {
  className?: string
  showHelpLink?: boolean
  helpLinkText?: string
  helpLinkHref?: string
}

export function PrivacyPolicyText({
  className = "mt-8 text-center text-sm text-gray-500",
  showHelpLink = false,
  helpLinkText = "Need help finding your tickets?",
  helpLinkHref = "#",
}: PrivacyPolicyTextProps) {
  return (
    <div className={className}>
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

      {showHelpLink && (
        <div className="mt-6 text-center">
          <a href={helpLinkHref} className="text-blue-600 hover:underline text-sm">
            {helpLinkText}
          </a>
        </div>
      )}
    </div>
  )
}
