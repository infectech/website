"use client";

import dynamic from "next/dynamic";

// WebGL only exists in the browser, so the viewer is skipped during SSR and
// its geometry is split into its own chunk.
const InfectechLogo3D = dynamic(() => import("@/components/infectech-logo/InfectechLogo3D"), {
  ssr: false,
});

/**
 * The box has a fixed size so the headline doesn't shift when the logo arrives.
 * The chrome is lit for dark pages, so it is deepened to read on this light one.
 */
export default function HeroLogo() {
  return (
    <div className="size-40 brightness-[0.72] contrast-[1.35] sm:size-52 lg:size-36 xl:size-52">
      <InfectechLogo3D />
    </div>
  );
}
