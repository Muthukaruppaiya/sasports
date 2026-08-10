"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "sa-loader-seen";

export function PageLoader() {
  const [visible, setVisible] = React.useState(true);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        setVisible(false);
        return;
      }
    } catch {
      // ignore storage errors
    }

    document.documentElement.classList.add("sa-loading");

    const start = performance.now();
    const duration = 1800;
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Ease-out progress feel
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          // ignore
        }
        setVisible(false);
        document.documentElement.classList.remove("sa-loading");
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.documentElement.classList.remove("sa-loading");
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          aria-busy="true"
          aria-label="Loading SA Sports"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-sky/25 blur-3xl" />
            <div className="absolute -right-16 bottom-1/4 h-64 w-64 rounded-full bg-ball-red/20 blur-3xl" />
            <div className="absolute inset-x-0 bottom-0 h-32 athletic-stripes-light opacity-40" />
          </div>

          <motion.div
            className="relative flex flex-col items-center px-6"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="relative"
              animate={{
                scale: [1, 1.04, 1],
                rotate: [0, -2, 2, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="absolute inset-0 rounded-full bg-sky/30 blur-2xl" />
              <Image
                src="/brand/logo.png"
                alt="SA Sports"
                width={140}
                height={140}
                priority
                className="relative h-28 w-28 object-contain drop-shadow-2xl sm:h-36 sm:w-36"
              />
            </motion.div>

            <motion.h1
              className="mt-6 font-display text-4xl tracking-[0.12em] sm:text-5xl"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.45 }}
            >
              SA SPORTS
            </motion.h1>
            <motion.p
              className="mt-2 text-[11px] font-bold uppercase tracking-[0.32em] text-sky-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28 }}
            >
              Range of Cricket
            </motion.p>

            <div className="mt-10 w-56 sm:w-72">
              <div className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                <span>Loading</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-sky via-sky-light to-bat-orange"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
