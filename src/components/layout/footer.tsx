import Link from "next/link";
import { AtSign, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/data/site";
import {
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "@/lib/whatsapp";

const quickLinks = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop/bats", label: "Bats" },
  { href: "/engraving", label: "Custom Engraving" },
  { href: "/jerseys", label: "Team Jerseys" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 athletic-stripes opacity-40" />
      <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-sky/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={64} className="hero-glow-ring rounded-full" />
            <div>
              <p className="font-display text-2xl tracking-wider">SA SPORTS</p>
              <p className="text-xs uppercase tracking-[0.2em] text-sky-light">
                {siteConfig.brand.tagline}
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm text-white/70">
            English Willow Specialists · Worldwide Shipping · Trusted by
            Cricketers.
          </p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
            Est. {siteConfig.brand.estYear}
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg tracking-wider text-sky-light">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/70 transition hover:text-sky-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg tracking-wider text-sky-light">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-[#25D366]" />
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <AtSign className="h-4 w-4 text-bat-orange" />
                {siteConfig.brand.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} SA Sports. All rights reserved.
      </div>
    </footer>
  );
}
