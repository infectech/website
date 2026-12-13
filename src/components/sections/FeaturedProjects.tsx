"use client";
import useSafeReducedMotion from "@/lib/useSafeReducedMotion";

import { motion } from "framer-motion";
import ProjectExplorer from "@/components/sections/ProjectExplorer";

export default function FeaturedProjects() {
  const reduce = useSafeReducedMotion();

  return (
    // Paper ground with white cards on top, so each card reads as an object
    // without needing a shadow or a tint.
    <section id="featured-projects" className="scroll-mt-16 py-24 sm:py-32 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="display-lg text-4xl sm:text-6xl text-ink max-w-2xl mb-4">
            Featured projects
          </h2>
          <p className="text-text-secondary max-w-xl">
            Not a portfolio of concepts. Live products, processing real orders,
            rent payments, and HR workflows today.
          </p>
        </motion.div>

        <ProjectExplorer />
      </div>
    </section>
  );
}
