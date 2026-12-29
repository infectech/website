"use client";
import useSafeReducedMotion from "@/lib/useSafeReducedMotion";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

// Every figure here is checkable against the portfolio or the contact page —
// no claims that only sound impressive.
const stats = [
  { value: 5, suffix: "", label: "Products of our own, live" },
  { value: 3, suffix: "", label: "Client stores running on PrimeOMS" },
  { value: 6, suffix: "+", label: "Payment & courier integrations shipped" },
  { value: 1, suffix: " day", label: "Reply time on every enquiry" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useSafeReducedMotion();
  // Start at the real number so the server render, crawlers and no-JS all see
  // it; the count-up only replaces it once the block scrolls into view.
  const [display, setDisplay] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || reduce || hasAnimated.current) return;
    hasAnimated.current = true;
    setDisplay(0);
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className="font-mono">
      {display}
      {suffix}
    </span>
  );
}

export default function Statistics() {
  const reduce = useSafeReducedMotion();

  return (
    <section className="py-24 sm:py-32 bg-bg-primary border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center sm:text-left"
            >
              <div className="text-4xl sm:text-5xl font-semibold text-ink mb-2">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="text-sm text-text-secondary leading-snug">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
