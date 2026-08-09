import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center bg-ice px-4 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-sky-dark">
        404
      </p>
      <h1 className="mt-3 font-display text-5xl tracking-wide text-navy">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-muted">
        That page isn&apos;t in our kit bag. Head back to the range.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Back Home</Link>
      </Button>
    </div>
  );
}
