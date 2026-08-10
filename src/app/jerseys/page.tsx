import type { Metadata } from "next";
import { ServicePage } from "@/components/services/service-page";

export const metadata: Metadata = {
  title: "Team Jerseys & Custom Printing",
  description:
    "Custom team jerseys and printing from SA Sports — match-day kits made for your squad.",
};

export default function JerseysPage() {
  return (
    <ServicePage
      title="Team Jerseys & Custom Printing"
      subtitle="Customised team jerseys for clubs, schools, and weekend sides. Share your squad details and we will kit you out."
      galleryLabel="Team Jersey"
      galleryImages={[
        "/images/categories/jerseys.png",
        "/images/categories/jerseys.png",
        "/images/categories/jerseys.png",
      ]}
      ctaMessage="Hi SA Sports! I'd like to enquire about custom team jerseys / printing."
      steps={[
        {
          title: "Share team details",
          copy: "Squad size, colours, and preferred style — message us on WhatsApp.",
        },
        {
          title: "Approve design",
          copy: "Confirm names, numbers, logos, and layout before printing.",
        },
        {
          title: "We print",
          copy: "Custom printing handled with match-day durability in mind.",
        },
        {
          title: "Collect or ship",
          copy: "Ready for the season — pickup or worldwide shipping.",
        },
      ]}
    />
  );
}
