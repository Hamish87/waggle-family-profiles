import { ComingSoon } from "@/components/coming-soon"

export default function ContactsPage() {
  return (
    <ComingSoon
      title="Family Contact Hub"
      description="Your comprehensive family rolodex with smart contact management, emergency contacts, and relationship tracking for extended family and friends."
      expectedLaunch="Q1 2024"
      features={[
        "Smart contact organization",
        "Emergency contact quick access",
        "Birthday & anniversary reminders",
        "Relationship mapping",
        "Contact sharing with family",
        "Integration with phone contacts",
        "Group messaging",
        "Contact history tracking"
      ]}
      showEmailSignup={false}
    />
  )
}
