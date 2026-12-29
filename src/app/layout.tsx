import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GreetingIntro from "@/components/ui/GreetingIntro";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// Self-hosted Latin variable subset (weights 400-500). Google Fonts
// intermittently hands out extensionless font URLs that Turbopack's
// next/font/google loader fails to resolve during production builds.
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  variable: "--font-inter",
  weight: "400 500",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://infec.tech"),
  title: {
    default: "Infectech — Engineering Intelligent Digital Products",
    template: "%s — Infectech",
  },
  description:
    "Infectech is a software engineering studio that designs, builds, and scales production systems: AI platforms, commerce infrastructure, and enterprise software.",
  keywords: [
    "Software Development Company",
    "AI Development Company",
    "SaaS Development",
    "Custom Software",
    "Enterprise Software",
    "Web Development",
    "Mobile Development",
    "Cloud Solutions",
    "Digital Transformation",
    "Technology Consulting",
  ],
  openGraph: {
    title: "Infectech — Engineering Intelligent Digital Products",
    description:
      "AI platforms, commerce infrastructure, and enterprise software, from first architecture decision to production traffic.",
    type: "website",
    // Without these, scrapers that find no og:url/og:site_name fall back to
    // guessing, and the card is attributed to whatever they infer.
    url: "/",
    siteName: "Infectech",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Infectech — Engineering Intelligent Digital Products",
    description:
      "AI platforms, commerce infrastructure, and enterprise software, from first architecture decision to production traffic.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Infectech",
  url: "https://infec.tech",
  logo: "https://infec.tech/images/logo%20black.png",
  description:
    "Infectech is a software engineering studio that designs, builds, and scales production systems: AI platforms, commerce infrastructure, and enterprise software.",
  sameAs: [
    "https://www.linkedin.com/company/infectechltd",
    "https://www.facebook.com/infectechltd",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Infectech",
  url: "https://infec.tech",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-bg-primary text-text-primary"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {/*
          Runs before the overlay below is parsed, so neither a reload within
          the same visit nor a reduced-motion visitor flashes the greeting:
          the server cannot know either condition, so the markup always
          contains the overlay and this hides it before it can paint.
          GreetingIntro then unmounts it.

          It injects its own style element rather than relying on a rule in
          globals.css, which is loaded asynchronously and is measurably not yet
          applied at this point — the rule has to exist before the overlay is
          parsed, not merely before hydration.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var hide=window.matchMedia('(prefers-reduced-motion: reduce)').matches;try{hide=hide||sessionStorage.getItem('infectech:intro-seen')==='1'}catch(e){}if(hide){var s=document.createElement('style');s.textContent='#greeting-intro{display:none!important}';document.head.appendChild(s)}}catch(e){}`,
          }}
        />
        <GreetingIntro />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
