export type StatusItem = {
  id: string;
  title: string;
  subtitle: string;
  thumb: string;
  video: string;
  durationMs: number;
  ctaLabel?: string;
  ctaHref?: string;
};

/**
 * WhatsApp-style status stories — admin can later manage this list.
 */
export const statuses: StatusItem[] = [
  {
    id: "status-new-stock",
    title: "New Stock",
    subtitle: "Fresh willow drops",
    thumb: "/images/products/english-willow-bat.png",
    video: "/videos/stadium.mp4",
    durationMs: 8000,
    ctaLabel: "Shop Bats",
    ctaHref: "/shop/bats",
  },
  {
    id: "status-pads",
    title: "Pads",
    subtitle: "Match-day protection",
    thumb: "/images/categories/pads.png",
    video: "/videos/stadium.mp4",
    durationMs: 8000,
    ctaLabel: "Shop Pads",
    ctaHref: "/shop/pads",
  },
  {
    id: "status-gloves",
    title: "Gloves",
    subtitle: "Grip that lasts",
    thumb: "/images/categories/gloves.png",
    video: "/videos/stadium.mp4",
    durationMs: 8000,
    ctaLabel: "Shop Gloves",
    ctaHref: "/shop/gloves",
  },
  {
    id: "status-shoes",
    title: "Shoes",
    subtitle: "Spikes & turf",
    thumb: "/images/categories/shoes.png",
    video: "/videos/stadium.mp4",
    durationMs: 8000,
    ctaLabel: "Shop Shoes",
    ctaHref: "/shop/shoes",
  },
  {
    id: "status-engraving",
    title: "Engraving",
    subtitle: "Make it yours",
    thumb: "/images/categories/engraving.png",
    video: "/videos/stadium.mp4",
    durationMs: 8000,
    ctaLabel: "Custom Engraving",
    ctaHref: "/engraving",
  },
  {
    id: "status-jerseys",
    title: "Jerseys",
    subtitle: "Team kits ready",
    thumb: "/images/categories/jerseys.png",
    video: "/videos/stadium.mp4",
    durationMs: 8000,
    ctaLabel: "Team Jerseys",
    ctaHref: "/jerseys",
  },
];
