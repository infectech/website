"use client";
import useSafeReducedMotion from "@/lib/useSafeReducedMotion";

import { motion } from "framer-motion";
import ProjectExplorer from "@/components/sections/ProjectExplorer";

export default function PortfolioClient() {
  const reduce = useSafeReducedMotion();

  return (
    <div className="pt-32 pb-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <h1 className="display-lg text-4xl sm:text-6xl text-ink mb-6">
            Our work
          </h1>
          <p className="text-lg text-text-secondary leading-relaxed">
            Not a portfolio of concepts. Live products, processing real orders,
            rent payments, and HR workflows today.
          </p>
        </motion.div>

        <ProjectExplorer />
      </div>
    </div>
  );
}
