"use client";

import { cn } from "@/lib/utils";

const steps = [
  { id: 1, label: "Summary" },
  { id: 2, label: "Payment" },
  { id: 3, label: "Confirmation" },
] as const;

export function CheckoutSteps({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="mb-8 flex items-center gap-2 sm:gap-3">
      {steps.map((step, index) => {
        const active = current === step.id;
        const done = current > step.id;
        return (
          <li key={step.id} className="flex flex-1 items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold",
                  done || active
                    ? "bg-navy text-white"
                    : "bg-sky/15 text-navy/50"
                )}
              >
                {step.id}
              </span>
              <span
                className={cn(
                  "hidden text-xs font-bold uppercase tracking-[0.16em] sm:inline",
                  active || done ? "text-navy" : "text-navy/40"
                )}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 ? (
              <div
                className={cn(
                  "h-0.5 flex-1 rounded-full",
                  current > step.id ? "bg-sky" : "bg-sky/20"
                )}
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
