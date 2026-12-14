"use client";

import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export function AwardsHero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { margin: "240px" });
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = isInView && !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      className="approach-pattern relative overflow-hidden bg-[#0c2847] pb-16 pt-28 lg:pb-24 lg:pt-36"
    >
      <div className="page-shell relative z-10">
        <div className="relative grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#83C9FF]">
              Foreign Language Academy
            </p>

            <h1 className="mt-5 font-heading text-[clamp(2.75rem,4.8vw,5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-white">
              Awards &amp;
              <br />
              Recognition
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-white/80 sm:text-lg">
              FLA typically grants 5 awards categorized into institutional
              achievements, teacher or student language proficiency
              recognitions, educator excellence, and recognizes overall
              performance.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#latest-awards"
                className="inline-flex h-14 items-center rounded-full bg-[#1d9bf0] px-8 text-base font-semibold text-white shadow-[0_14px_30px_rgba(29,155,240,0.3)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#1a8cd8]"
              >
                Discover Latest Awards →
              </a>

              <Link
                href="/about"
                prefetch={false}
                className="inline-flex h-14 items-center rounded-full border border-white/25 bg-white/10 px-8 text-base font-medium text-white transition-all duration-300 hover:bg-white/20"
              >
                About FLA
              </Link>
            </div>
          </motion.div>

          <div className="relative min-h-[340px] sm:min-h-[420px]">
            <motion.img
              src="/approachhero1-opt.webp"
              alt="FLA award-winning language training"
              width={900}
              height={491}
              decoding="async"
              animate={
                shouldAnimate
                  ? { y: [0, -14, 0], rotate: [-2, 2, -2] }
                  : { y: 0, rotate: -2 }
              }
              transition={{
                y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 8, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute left-[4%] top-0 h-[250px] w-[230px] rounded-[28px] object-cover shadow-[0_30px_80px_rgba(0,0,0,0.22)] will-change-transform sm:left-[8%] sm:h-[330px] sm:w-[330px] lg:h-[380px] lg:w-[380px]"
            />

            <motion.img
              src="/approachhero2-opt.webp"
              alt="Language proficiency recognition"
              width={560}
              height={540}
              decoding="async"
              animate={
                shouldAnimate
                  ? { y: [0, -10, 0], rotate: [3, 1, 3] }
                  : { y: 0, rotate: 3 }
              }
              transition={{
                y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 9, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute right-2 top-4 h-[105px] w-[160px] rounded-[22px] object-cover shadow-[0_24px_60px_rgba(0,0,0,0.18)] will-change-transform sm:right-0 sm:top-2 sm:h-[150px] sm:w-[230px]"
            />

            <motion.img
              src="/approachhero3-opt.webp"
              alt="Global language excellence"
              width={640}
              height={427}
              decoding="async"
              animate={
                shouldAnimate
                  ? { y: [0, 12, 0], rotate: [-3, -1, -3] }
                  : { y: 0, rotate: -3 }
              }
              transition={{
                y: { duration: 7, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: 10, repeat: Infinity, ease: "easeInOut" },
              }}
              className="absolute bottom-8 right-3 h-[115px] w-[170px] rounded-[22px] object-cover shadow-[0_24px_60px_rgba(0,0,0,0.18)] will-change-transform sm:bottom-6 sm:right-6 sm:h-[170px] sm:w-[260px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
