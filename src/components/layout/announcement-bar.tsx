import Link from "next/link";
import { siteConfig } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";

export function AnnouncementBar() {
  return (
    <div className="relative z-50 overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 athletic-stripes opacity-20" />
      <div className="relative mx-auto flex max-w-[1440px] items-center justify-center gap-3 px-4 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.18em] sm:text-xs">
        <span className="truncate">{siteConfig.announcement}</span>
        <Link
          href={whatsappLink("Hi SA Sports! New stock enquiry.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden shrink-0 rounded-full bg-sky px-3 py-1 text-[10px] font-bold tracking-wider text-white hover:bg-sky-light sm:inline-flex"
        >
          WhatsApp
        </Link>
      </div>
    </div>
  );
}
