"use client";
import useSafeReducedMotion from "@/lib/useSafeReducedMotion";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import NodeDiagram from "@/components/ui/NodeDiagram";
import TiltCard from "@/components/ui/TiltCard";

type Category = "All" | "AI" | "E-Commerce" | "SaaS" | "HR Tech" | "Local Services";

type Project = {
  title: string;
  tagline: string;
  status: "Live" | "In Progress";
  industry: string;
  description: string;
  tech: string[];
  link?: string;
  cta?: string;
  logo?: string;
  logoWide?: boolean;
  categories: Category[];
};

const projects: Project[] = [
  {
    title: "AIHR",
    tagline: "AI-powered HR & recruitment platform",
    status: "Live",
    industry: "HR Tech / Enterprise SaaS",
    description:
      "AI-driven CV screening, candidate matching, video-interview analysis, attrition prediction, performance management, and workforce planning in one cloud platform.",
    tech: ["Next.js", "AI/ML matching engine", "Cloud-native architecture"],
    link: "https://aihr.daffodilglobal.ai",
    logo: "/aihr.png",
    categories: ["AI", "HR Tech"],
  },
  {
    title: "AmarBiz",
    tagline: "Operating system for Facebook & Instagram sellers",
    status: "Live",
    industry: "E-Commerce / SaaS",
    description:
      "Captures inbox orders automatically, routes each order to the best courier (Pathao, RedX, Steadfast, Paperfly, Carrybee), reconciles COD in seconds, and uses AI to flag risky orders before they cost the seller money. Integrates bKash, Nagad, Rocket, SSLCommerz, and Upay.",
    tech: ["AI order intelligence", "Multi-courier integration", "Payments infrastructure"],
    link: "https://fc.daffodilglobal.ai",
    logo: "/amarbiz.png",
    categories: ["AI", "E-Commerce", "SaaS"],
  },
  {
    title: "Grameen Pest Control",
    tagline: "Bilingual service platform for a 35-year-old pest control company",
    status: "Live",
    industry: "Local Services / SMB",
    description:
      "A full bilingual (Bangla/English) service site with live WhatsApp booking, per-service landing pages, and package pricing, serving enterprise clients including Square Group, Beximco, Bashundhara Group, Walton, and KFC Bangladesh.",
    tech: ["Localized front-end", "WhatsApp booking integration"],
    link: "https://grameenpestbd.com",
    logo: "/grameenpest.png",
    categories: ["Local Services"],
  },
  {
    title: "Sonic",
    tagline: "AI conversation intelligence",
    status: "Live",
    industry: "AI / Analytics",
    description: "An AI-powered platform for analyzing and surfacing insight from conversations at scale.",
    tech: ["Applied AI / NLP"],
    link: "https://sonic-cyan.vercel.app",
    logo: "/sonic.png",
    categories: ["AI"],
  },
  {
    title: "Rookiesdnmco",
    tagline: "Full-stack storefront & admin solution",
    status: "Live",
    industry: "E-Commerce / Retail",
    description:
      "A complete e-commerce solution: customer-facing storefront paired with an admin panel built on the PrimeOMS platform, covering catalog, orders, and fulfillment end to end.",
    tech: ["PrimeOMS integration", "Storefront", "Admin panel"],
    link: "https://rookiesdnmco.com",
    logo: "/rookies.png",
    categories: ["E-Commerce"],
  },
  {
    title: "Orvaze",
    tagline: "Premium minimalist menswear brand storefront",
    status: "Live",
    industry: "E-Commerce / Fashion Retail",
    description:
      "An online store for a Bangladeshi menswear brand covering panjabi, shirts, pants, and pajama, with cash on delivery across all 64 districts and exchanges within 7 days.",
    tech: ["E-commerce storefront", "Nationwide COD", "7-day exchanges"],
    link: "https://orvaze.com",
    logo: "/orvaze-wordmark.png",
    logoWide: true,
    categories: ["E-Commerce"],
  },
  {
    title: "Silverspace",
    tagline: "Streetwear brand storefront with a living lookbook",
    status: "Live",
    industry: "E-Commerce / Fashion Retail",
    description:
      "An online store for a clothing brand built around its drops: hoodies and tees organised into collections, a lookbook and timeline, new arrivals and offers, plus order tracking, reviews, and a product request form.",
    tech: ["E-commerce storefront", "Collections & lookbook", "Order tracking"],
    link: "https://silverspacefits.com",
    logo: "/silverspace.png",
    categories: ["E-Commerce"],
  },
  {
    title: "Memoriqo",
    tagline: "Custom websites for life's biggest moments",
    status: "Live",
    industry: "Digital Gifting / Personal",
    description:
      "A digital wish platform: custom-built websites for birthdays, wedding invitations, anniversaries, and other celebrations, turning a simple message into a shareable, personalized experience.",
    tech: ["Next.js", "Custom templating"],
    link: "https://memoriqo.infec.tech",
    logo: "/memoriqo.png",
    categories: ["SaaS"],
  },
  {
    title: "Infectech Agents",
    tagline: "We make agents. All kinds of agents.",
    status: "Live",
    industry: "AI / Agent Engineering",
    description:
      "A custom agent foundry: research, support, sales, coding, voice, ops, data analysis, browser automation, finance, recruiting, legal, and personal-assistant agents, built to perceive, reason, remember, use tools, and act with human approval, then deployed to a client's cloud, Infectech's cloud, or on-premise.",
    tech: ["Claude / GPT / Gemini", "RAG & long-term memory", "Multi-agent orchestration"],
    link: "https://agent.infec.tech",
    categories: ["AI"],
  },
];

const flagships = [
  {
    title: "PrimeOMS",
    subtitle: "Unified E-Commerce Order Management & Front Store Platform",
    industry: "E-Commerce Infrastructure",
    description:
      "A complete commerce operating system: one platform to manage stock, sales, orders, and public-facing storefronts, so a business runs its entire commerce operation, inventory, fulfillment, and the store customers actually see, from a single system of record instead of stitching together spreadsheets, a website builder, and a courier app.",
    nodes: ["Inventory & Stock", "Order Management", "Front Store", "Fulfillment"],
    link: "https://primeoms.infec.tech",
    logo: "/primeoms.png",
    showNodeDiagram: true,
  },
  {
    title: "Barighor",
    subtitle: "Digital rent management for landlords",
    industry: "PropTech / SaaS",
    description:
      "Replaces the paper rent notebook: automatic monthly invoicing, a self-serve tenant portal, multi-building dashboards, and full payment history, built bilingually for the Bangladesh market.",
    nodes: ["Tenant Portal", "Automatic Invoicing", "Multi-Building Dashboard", "Payment History"],
    link: "https://barighor.infec.tech/",
    logo: "/barighor.png",
    showNodeDiagram: false,
  },
];

const filters: Category[] = ["All", "AI", "E-Commerce", "SaaS", "HR Tech", "Local Services"];

export default function FeaturedProjects() {
  const [filter, setFilter] = useState<Category>("All");
  const reduce = useSafeReducedMotion();

  const visible =
    filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="featured-projects" className="scroll-mt-16 py-24 sm:py-32 bg-bg-surface">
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

        <div className="flex flex-wrap gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ease-out border active:scale-95 ${
                filter === f
                  ? "border-ink bg-ink text-white"
                  : "border-border text-text-secondary hover:border-border-hover"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {visible.map((p, i) => (
            <motion.div
              key={p.title}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06, ease: [0.23, 1, 0.32, 1] }}
            >
              <TiltCard
                as="a"
                href={p.link}
                target="_blank"
                rel="noopener"
                className="group flex flex-col h-full p-7 rounded-2xl border border-border hover:border-border-hover transition-colors duration-300"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-start gap-3">
                    {p.logo && (
                      <div
                        className={`w-14 h-14 ${p.logoWide ? "w-auto px-3" : ""} rounded-xl border border-border bg-bg-surface flex items-center justify-center shrink-0 overflow-hidden`}
                      >
                        <Image
                          src={p.logo}
                          alt={`${p.title} logo`}
                          width={p.logoWide ? 270 : 44}
                          height={p.logoWide ? 50 : 44}
                          className={p.logoWide ? "object-contain w-auto h-7 sm:h-9" : "object-contain"}
                        />
                      </div>
                    )}
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success mb-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                        Live
                      </span>
                      <h3 className="text-xl font-semibold text-ink">{p.title}</h3>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-text-secondary group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                  />
                </div>
                <p className="text-sm text-text-secondary mb-1">{p.tagline}</p>
                <p className="text-xs font-mono text-text-secondary/70 mb-4">{p.industry}</p>
                <p className="text-sm text-text-secondary leading-relaxed mb-5 flex-1">
                  {p.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-bg-muted text-text-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6 mb-6">
          {flagships.map((flagship) => (
            <motion.div
              key={flagship.title}
              id={flagship.title.toLowerCase()}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
              className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-bg-primary to-bg-surface p-8 sm:p-12 transition-colors duration-300 hover:border-border-hover"
            >
              {flagship.showNodeDiagram && (
                <NodeDiagram className="absolute inset-0 w-full h-full opacity-30" />
              )}
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand mb-4 px-3 py-1 rounded-full border border-brand/30 bg-brand/10">
                  Flagship
                </span>
                <div className="flex items-center gap-4 mb-2">
                  {flagship.logo && (
                    <div className="w-14 h-14 rounded-xl border border-border bg-bg-surface flex items-center justify-center shrink-0 overflow-hidden">
                      <Image src={flagship.logo} alt={`${flagship.title} logo`} width={40} height={40} className="object-contain" />
                    </div>
                  )}
                  <h3 className="display-lg text-3xl sm:text-5xl text-ink">
                    {flagship.title}
                  </h3>
                </div>
                <p className="text-text-secondary mb-1">{flagship.subtitle}</p>
                <p className="text-xs font-mono text-text-secondary/70 mb-6">{flagship.industry}</p>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-3xl mb-8">
                  {flagship.description}
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-8">
                  {flagship.nodes.map((node, i) => (
                    <div key={node} className="flex items-center gap-3">
                      <span className="px-4 py-2 rounded-xl border border-border bg-bg-surface text-sm font-medium text-ink">
                        {node}
                      </span>
                      {i < flagship.nodes.length - 1 && (
                        <ArrowUpRight
                          size={16}
                          className="rotate-45 text-text-secondary/50 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>

                <a
                  href={flagship.link}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-ink text-white text-sm font-semibold transition-transform duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.97] active:translate-y-0"
                >
                  Visit {flagship.title}
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
