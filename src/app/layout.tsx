import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { CartProvider } from "@/components/cart/cart-provider";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Navbar } from "@/components/layout/navbar";
import { StatusBar } from "@/components/status/status-bar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import "./globals.css";

const display = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SA Sports | Range of Cricket",
    template: "%s | SA Sports",
  },
  description:
    "SA Sports — English Willow Specialists. Bats, pads, gloves, shoes, custom engraving & team jerseys. Worldwide shipping. Order on WhatsApp.",
  openGraph: {
    title: "SA Sports | Range of Cricket",
    description:
      "English Willow Specialists · Worldwide Shipping · Trusted by Cricketers",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${sans.variable} font-sans antialiased`}
      >
        <CartProvider>
          <AnnouncementBar />
          <Navbar />
          <StatusBar />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
          <CartDrawer />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  );
}
