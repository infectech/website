"use client";

import dynamic from "next/dynamic";
import { useCallback, useSyncExternalStore } from "react";

// WebGL only exists in the browser, so the viewer is skipped during SSR and
// its geometry is split into its own chunk.
const InfectechLogo3D = dynamic(() => import("@/components/infectech-logo/InfectechLogo3D"), {
  ssr: false,
});

function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * The logo lives in the navbar on desktop and in the hero on smaller screens.
 * `media` stops the hidden copy from creating a WebGL context. The box keeps
 * the size given by `className`, so nothing shifts when the logo arrives.
 * The chrome is lit for dark pages, so it is deepened to read on light ones.
 */
export default function ChromeLogo({
  media,
  className,
}: {
  media?: string;
  className: string;
}) {
  const matchesQuery = useMediaQuery(media ?? "(min-width: 0px)");
  const active = media ? matchesQuery : true;

  return (
    <div className={`brightness-[0.72] contrast-[1.35] ${className}`}>
      {active && <InfectechLogo3D />}
    </div>
  );
}
