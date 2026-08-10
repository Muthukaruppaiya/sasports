import type { Metadata } from "next";
import { ServicePage } from "@/components/services/service-page";

export const metadata: Metadata = {
  title: "Custom Bat Engraving",
  description:
    "Laser-engraved cricket bats from SA Sports — names, designs, and personal marks.",
};

export default function EngravingPage() {
  return (
    <ServicePage
      title="Custom Bat Engraving"
      subtitle="Make your willow unmistakable with laser engraving for names, numbers, crests, and personal marks."
      galleryLabel="Engraved Bat"
      galleryImages={[
        "/images/products/english-willow-bat.png",
        "/images/products/nb-dc-6001-bat.png",
        "/images/categories/engraving.png",
      ]}
      ctaMessage="Hi SA Sports! I'd like to enquire about custom bat engraving."
      steps={[
        {
          title: "Choose bat",
          copy: "Pick a bat from our English willow range — or bring your own.",
        },
        {
          title: "Submit design",
          copy: "Send your name, number, or artwork on WhatsApp.",
        },
        {
          title: "We engrave",
          copy: "Our team laser-engraves your mark with clean, lasting detail.",
        },
        {
          title: "Collect or ship",
          copy: "Pickup locally or arrange worldwide shipping.",
        },
      ]}
    />
  );
}
