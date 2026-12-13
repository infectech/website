"use client";
import useSafeReducedMotion from "@/lib/useSafeReducedMotion";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

const PRODUCT = "Infectech Product";
const STORE = "Client Store · Powered by PrimeOMS";
const CLIENT = "Client Work";
const CONTRIBUTION = "Engineering Contribution";

const categories = [
  PRODUCT,
  STORE,
  CLIENT,
  CONTRIBUTION,
] as const;

type Category = "All" | (typeof categories)[number];

type Project = {
  title: string;
  tagline: string;
  industry: string;
  description: string;
  tech: string[];
  link: string;
  logo?: string;
  logoWide?: boolean;
  category: (typeof categories)[number];
  /** Grid placement classes, on a six-column grid (one column = 2/6). */
  layout?: string;
  /** Stretches over two rows; content stays packed at the top. */
  tall?: boolean;
};

// Each category owns one hue, used only as a thin accent: the dot and label
// on a card, the border colour on hover, and the dot in its filter button.
// Every class is spelled out in full so Tailwind can see it.
const GROUP = {
  [PRODUCT]: {
    name: "Infectech Product",
    dot: "bg-group-product",
    label: "text-group-product",
    border: "hover:border-group-product",
    arrow: "group-hover:text-group-product",
  },
  [STORE]: {
    name: "Client Store · PrimeOMS",
    dot: "bg-group-store",
    label: "text-group-store",
    border: "hover:border-group-store",
    arrow: "group-hover:text-group-store",
  },
  [CLIENT]: {
    name: "Client Work",
    dot: "bg-group-client",
    label: "text-group-client",
    border: "hover:border-group-client",
    arrow: "group-hover:text-group-client",
  },
  [CONTRIBUTION]: {
    name: "Engineering Contribution",
    dot: "bg-group-contribution",
    label: "text-group-contribution",
    border: "hover:border-group-contribution",
    arrow: "group-hover:text-group-contribution",
  },
};

// Listed in display order. The layout is a three-column grid on wide screens:
// PrimeOMS full width, a row of client stores, then blocks of one tall card
// beside cards that take the rest of the row. The grid is six columns so a
// row can also be split in half.
const projects: Project[] = [
  {
    title: "PrimeOMS",
    tagline: "Unified E-Commerce Order Management & Front Store Platform",
    industry: "E-Commerce Infrastructure",
    description:
      "A complete commerce operating system: one platform to manage stock, sales, orders, and public-facing storefronts, so a business runs its entire commerce operation, inventory, fulfillment, and the store customers actually see, from a single system of record instead of stitching together spreadsheets, a website builder, and a courier app.",
    tech: ["Inventory & Stock", "Order Management", "Front Store", "Fulfillment"],
    link: "https://primeoms.infec.tech",
    logo: "/primeoms.png",
    category: PRODUCT,
    layout: "lg:col-span-6",
  },
  {
    title: "Rookies",
    tagline: "Full-stack storefront & admin solution",
    industry: "E-Commerce / Retail",
    description:
      "A complete e-commerce solution: customer-facing storefront paired with an admin panel built on the PrimeOMS platform, covering catalog, orders, and fulfillment end to end.",
    tech: ["PrimeOMS integration", "Storefront", "Admin panel"],
    link: "https://rookiesdnmco.com",
    logo: "/rookies-wordmark.png",
    logoWide: true,
    layout: "lg:col-span-2",
    category: STORE,
  },
  {
    title: "Orvaze",
    tagline: "Premium minimalist menswear brand storefront",
    industry: "E-Commerce / Fashion Retail",
    description:
      "An online store for a Bangladeshi menswear brand covering panjabi, shirts, pants, and pajama, with cash on delivery across all 64 districts and exchanges within 7 days.",
    tech: ["E-commerce storefront", "Nationwide COD", "7-day exchanges"],
    link: "https://orvaze.com",
    logo: "/orvaze-wordmark.png",
    logoWide: true,
    layout: "lg:col-span-2",
    category: STORE,
  },
  {
    title: "Silverspacefits",
    tagline: "Streetwear brand storefront with a living lookbook",
    industry: "E-Commerce / Fashion Retail",
    description:
      "An online store for a clothing brand built around its drops: hoodies and tees organised into collections, a lookbook and timeline, new arrivals and offers, plus order tracking, reviews, and a product request form.",
    tech: ["E-commerce storefront", "Collections & lookbook", "Order tracking"],
    link: "https://silverspacefits.com",
    logo: "/silverspace.png",
    layout: "lg:col-span-2",
    category: STORE,
  },
  {
    title: "Infectech Agents",
    tagline: "We make agents. All kinds of agents.",
    industry: "AI / Agent Engineering",
    description:
      "A custom agent foundry: research, support, sales, coding, voice, ops, data analysis, browser automation, finance, recruiting, legal, and personal-assistant agents, built to perceive, reason, remember, use tools, and act with human approval, then deployed to a client's cloud, Infectech's cloud, or on-premise.",
    tech: ["Claude / GPT / Gemini", "RAG & long-term memory", "Multi-agent orchestration"],
    link: "https://agent.infec.tech",
    category: PRODUCT,
    layout: "lg:col-span-2 lg:row-span-2",
    tall: true,
  },
  {
    title: "Memoriqo",
    tagline: "Custom websites for life's biggest moments",
    industry: "Digital Gifting / Personal",
    description:
      "A digital wish platform: custom-built websites for birthdays, wedding invitations, anniversaries, and other celebrations, turning a simple message into a shareable, personalized experience.",
    tech: ["Next.js", "Custom templating"],
    link: "https://memoriqo.infec.tech",
    logo: "/memoriqo.png",
    category: PRODUCT,
    layout: "lg:col-span-4",
  },
  {
    title: "Barighor",
    tagline: "Digital rent management for landlords",
    industry: "PropTech / SaaS",
    description:
      "Replaces the paper rent notebook: automatic monthly invoicing, a self-serve tenant portal, multi-building dashboards, and full payment history, built bilingually for the Bangladesh market.",
    tech: ["Tenant Portal", "Automatic Invoicing", "Multi-Building Dashboard", "Payment History"],
    link: "https://barighor.infec.tech/",
    logo: "/barighor.png",
    category: PRODUCT,
    layout: "lg:col-span-4",
  },
  {
    title: "Subtext",
    tagline: "Private messaging, reimagined",
    industry: "Consumer / Privacy",
    description:
      "End-to-end encrypted messaging with hidden, password-locked spaces: switch identities in one tap, so someone who picks up your phone finds nothing. Request-before-chat, private groups, and no tracking.",
    tech: ["End-to-end encryption", "Hidden spaces", "Request before chat"],
    link: "https://subtext-bd.vercel.app/",
    category: PRODUCT,
    layout: "lg:col-span-3",
  },
  {
    title: "Grameen Pest Control",
    tagline: "Bilingual service platform for a 35-year-old pest control company",
    industry: "Local Services / SMB",
    description:
      "A full bilingual (Bangla/English) service site with live WhatsApp booking, per-service landing pages, and package pricing, serving enterprise clients including Square Group, Beximco, Bashundhara Group, Walton, and KFC Bangladesh.",
    tech: ["Localized front-end", "WhatsApp booking integration"],
    link: "https://grameenpestbd.com",
    logo: "/grameenpest.png",
    category: CLIENT,
    layout: "lg:col-span-3",
  },
  {
    title: "AmarBiz",
    tagline: "Operating system for Facebook & Instagram sellers",
    industry: "E-Commerce / SaaS",
    description:
      "Captures inbox orders automatically, routes each order to the best courier (Pathao, RedX, Steadfast, Paperfly, Carrybee), reconciles COD in seconds, and uses AI to flag risky orders before they cost the seller money. Integrates bKash, Nagad, Rocket, SSLCommerz, and Upay.",
    tech: ["AI order intelligence", "Multi-courier integration", "Payments infrastructure"],
    link: "https://fc.daffodilglobal.ai",
    logo: "/amarbiz.png",
    category: CONTRIBUTION,
    layout: "lg:col-start-1 lg:col-span-4",
  },
  {
    title: "AIHR",
    tagline: "AI-powered HR & recruitment platform",
    industry: "HR Tech / Enterprise SaaS",
    description:
      "AI-driven CV screening, candidate matching, video-interview analysis, attrition prediction, performance management, and workforce planning in one cloud platform.",
    tech: ["Next.js", "AI/ML matching engine", "Cloud-native architecture"],
    link: "https://aihr.daffodilglobal.ai",
    logo: "/aihr-wordmark.png",
    logoWide: true,
    category: CONTRIBUTION,
    layout: "lg:col-start-5 lg:col-span-2 lg:row-span-2",
    tall: true,
  },
  {
    title: "Sonic",
    tagline: "AI conversation intelligence",
    industry: "AI / Analytics",
    description: "An AI-powered platform for analyzing and surfacing insight from conversations at scale.",
    tech: ["Applied AI / NLP"],
    link: "https://sonic-cyan.vercel.app",
    logo: "/sonic.png",
    category: CONTRIBUTION,
    layout: "lg:col-start-1 lg:col-span-4",
  },
];

const filters: Category[] = ["All", ...categories];

export default function FeaturedProjects() {
  const [filter, setFilter] = useState<Category>("All");
  const reduce = useSafeReducedMotion();

  // A filtered grid drops the placement classes: the spans only line up
  // when every card is present, so it falls back to a plain three-up grid.
  const laidOut = filter === "All";
  const visible =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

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

        <div className="flex flex-wrap gap-2 mb-12">
          {filters.map((f) => {
            const g = f === "All" ? null : GROUP[f as (typeof categories)[number]];
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ease-out border active:scale-95 ${
                  filter === f
                    ? "border-ink bg-ink text-white"
                    : "border-border bg-bg-surface text-text-secondary hover:border-border-hover"
                }`}
              >
                {g && (
                  <span
                    aria-hidden="true"
                    className={`mr-2 size-1.5 rounded-full ${g.dot}`}
                  />
                )}
                {f}
              </button>
            );
          })}
        </div>

        <div
          className={
            laidOut
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6"
              : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          }
        >
          {visible.map((p, i) => {
            // Only in the full grid; a filtered list has no fixed placements.
            const roomy = laidOut && !!p.layout?.includes("col-span-4");
            const g = GROUP[p.category];
            return (
              <motion.div
                key={p.title}
                className={laidOut && p.layout ? p.layout : undefined}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.06, ease: [0.23, 1, 0.32, 1] }}
              >
                <TiltCard
                  as="a"
                  href={p.link}
                  target="_blank"
                  rel="noopener"
                  className={`group flex flex-col h-full p-7 rounded-2xl border border-border bg-bg-surface transition-colors duration-300 ${g.border}`}
                >
                  {/* Two-thirds-width cards read in two parts, identity left and
                      detail right, instead of a single line of text across. */}
                  <div className={roomy ? "flex flex-col h-full" : "contents"}>
                  <div className={roomy ? "flex flex-col lg:flex-row lg:items-center lg:gap-12 flex-1" : "contents"}>
                    <div className={roomy ? "lg:w-2/5 lg:shrink-0" : "contents"}>
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-start gap-3">
                          {p.logo && (
                            <div
                              className={`w-14 h-14 ${p.logoWide ? "w-auto px-3" : ""} rounded-xl bg-bg-primary flex items-center justify-center shrink-0 overflow-hidden`}
                            >
                              <Image
                                src={p.logo}
                                alt={`${p.title} logo`}
                                width={p.logoWide ? 270 : 44}
                                height={p.logoWide ? 50 : 44}
                                className={p.logoWide ? "object-contain w-auto h-auto max-w-28 sm:max-w-36 lg:max-w-32 xl:max-w-40" : "object-contain"}
                              />
                            </div>
                          )}
                          <div>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success mb-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                              Live
                            </span>
                            <h3 className="font-display text-[1.375rem] leading-tight font-semibold tracking-[-0.02em] text-ink">
                              {p.title}
                            </h3>
                          </div>
                        </div>
                        <ArrowUpRight
                          size={20}
                          className={`mt-1 text-text-secondary ${g.arrow} group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0`}
                        />
                      </div>
                      <p className="text-sm text-text-secondary mb-1">{p.tagline}</p>
                      <p className="text-xs font-mono text-text-secondary/70 mb-4">{p.industry}</p>
                    </div>
                    <div className={roomy ? "lg:flex-1 lg:flex lg:flex-col" : "contents"}>
                      <p
                        className={`text-sm text-text-secondary leading-relaxed mb-6 ${
                          p.tall ? "" : "flex-1"
                        } ${laidOut && p.layout?.startsWith("lg:col-span-6") ? "max-w-3xl" : ""}`}
                      >
                        {p.description}
                      </p>
                      {/* Tech as one quiet line rather than a row of pills. */}
                      <p className="text-xs font-mono leading-relaxed text-text-secondary">
                        {p.tech.map((t, n) => (
                          <span key={t}>
                            {n > 0 && <span className="text-text-muted"> · </span>}
                            {t}
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>
                  {/* Category as a colophon across the foot of the card. */}
                  <p
                    className={`mt-5 pt-4 border-t border-border flex items-center gap-2 text-xs font-medium ${g.label}`}
                  >
                    <span aria-hidden="true" className={`size-1.5 rounded-full ${g.dot}`} />
                    {g.name}
                  </p>
                </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
