import { ComingSoon } from "@/components/coming-soon"

export default function HolidaysPage() {
  return (
    <ComingSoon
      title="Holiday & Travel Planner"
      description="Plan family vacations, track holiday traditions, and create memorable experiences with intelligent trip planning and budget management."
      expectedLaunch="Q3 2024"
      features={[
        "Trip itinerary planning",
        "Budget tracking & splitting",
        "Packing list generator",
        "Activity recommendations",
        "Weather & travel alerts",
        "Photo & memory collection",
        "Holiday tradition tracker",
        "Family calendar integration"
      ]}
      showEmailSignup={false}
    />
  )
}
