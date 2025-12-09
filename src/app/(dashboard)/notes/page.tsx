import { ComingSoon } from "@/components/coming-soon"

export default function NotesPage() {
  return (
    <ComingSoon
      title="Family Bulletin Board"
      description="Share important family updates, create collaborative notes, and keep everyone in the loop with your digital family bulletin board."
      expectedLaunch="Q1 2024"
      features={[
        "Shared family notes",
        "Important announcements",
        "Collaborative shopping lists",
        "Photo & file sharing",
        "Voice note recording",
        "Priority message alerts",
        "Note categories & tags",
        "Family feed timeline"
      ]}
      showEmailSignup={false}
    />
  )
}
