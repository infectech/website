"use client";

const clients = [
  "Rookiesdnmco",
  "Orvaze",
  "Silverspacefits",
  "Grameen Pest Control",
];

const products = [
  "PrimeOMS",
  "Infectech Agents",
  "Barighor",
  "Memoriqo",
  "Subtext",
];

function BrandRow({
  label,
  brands,
  animationClass,
}: {
  label: string;
  brands: string[];
  animationClass: string;
}) {
  // Four copies keep each marquee wider than its row; the -50% keyframe
  // shift lands on an identical half, so the loop stays seamless.
  const loop = [...brands, ...brands, ...brands, ...brands];

  return (
    <div className="grid gap-3 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-8">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">
        {label}
      </p>

      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div
          className={`flex w-max gap-12 sm:gap-16 motion-reduce:animate-none ${animationClass}`}
        >
          {loop.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              aria-hidden={i >= brands.length}
              className="font-display text-xl sm:text-2xl font-medium text-text-secondary/70 whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function TrustedBy() {
  return (
    <section className="py-16 sm:py-20 bg-bg-primary border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <h2 className="sr-only">Clients and our products</h2>

        <BrandRow
          label="Clients"
          brands={clients}
          animationClass="animate-[marquee_28s_linear_infinite]"
        />
        <BrandRow
          label="Our products"
          brands={products}
          animationClass="animate-[marquee_32s_linear_infinite]"
        />
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
