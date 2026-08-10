/**
 * Storefront config — structured for a future admin panel.
 * Swap values here (or later from CMS/API) without touching UI components.
 */
export const siteConfig = {
  brand: {
    name: "SA Sports",
    shortName: "SA Sports",
    tagline: "Range of Cricket",
    handle: "@sasports11",
    estYear: 2019,
  },
  contact: {
    whatsapp: "919600004723",
    whatsappDisplay: "+91 9600004723",
    instagram: "https://www.instagram.com/sasports11/",
    // Wired for admin later
    email: "",
    address: "",
  },
  commerce: {
    currency: "INR",
    priceMode: "catalog" as const,
    checkoutMode: "online" as const,
    enableCart: true,
    enableBuyNow: true,
  },
  media: {
    heroVideo: "/videos/stadium.mp4",
    promoVideo: "/videos/stadium.mp4",
    // Remote fallback if local file missing
    heroVideoRemote:
      "https://videos.pexels.com/video-files/18042828/18042828-sd_640_360_30fps.mp4",
  },
  announcement:
    "English Willow Specialists · Worldwide Shipping · Secure Online Checkout",
} as const;

export type SiteConfig = typeof siteConfig;
