import { ComingSoon } from "@/components/coming-soon"

export default function HealthPage() {
  return (
    <ComingSoon
      title="Family Health Hub"
      description="Keep track of your family's health records, appointments, medications, and wellness goals all in one secure place."
      expectedLaunch="Q2 2024"
      features={[
        "Medical appointment scheduling",
        "Vaccination tracking",
        "Medication reminders",
        "Health record storage",
        "Doctor contact management",
        "Emergency medical info",
        "Growth tracking for kids",
        "Wellness goal setting"
      ]}
      showEmailSignup={false}
    />
  )
}
