import { ComingSoon } from "@/components/coming-soon"

export default function HelpPage() {
  return (
    <ComingSoon
      title="Help Center"
      description="Comprehensive guides, tutorials, and support resources to help you get the most out of Waggle."
      expectedLaunch="Q1 2024"
      features={[
        "Step-by-step setup guides",
        "Video tutorials",
        "Troubleshooting articles",
        "Feature documentation",
        "Community forum",
        "Live chat support"
      ]}
      showEmailSignup={true}
    />
  )
}
