import { ComingSoon } from "@/components/coming-soon"

export default function BlogPage() {
  return (
    <ComingSoon
      title="Waggle Blog"
      description="Family organization tips, parenting insights, and product updates from the Waggle team."
      expectedLaunch="Q2 2024"
      features={[
        "Parenting tips and tricks",
        "Family organization guides",
        "Product updates and announcements",
        "Guest posts from family experts",
        "Community success stories",
        "Seasonal family activities"
      ]}
      showEmailSignup={true}
    />
  )
}
