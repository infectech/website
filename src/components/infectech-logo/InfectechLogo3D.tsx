"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createInfectechLogo, type InfectechLogoOptions } from "./viewer";

export interface InfectechLogo3DProps extends InfectechLogoOptions {
  className?: string;
  style?: CSSProperties;
  /** Still image shown while loading, and instead of the 3D view if WebGL is unavailable. */
  poster?: string;
  label?: string;
}

/** Mirror-chrome Infectech mark. It fills its parent, so give the parent a size. */
export default function InfectechLogo3D({
  className,
  style,
  poster = "/brand/infectech-chrome-poster.png",
  label = "Infectech logo, rotating. Drag to turn it.",
  autoRotate,
  speed,
  interactive,
  startAngle,
}: InfectechLogo3DProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!canvas.current) return;
    // Only pass what was set, so the viewer's own defaults apply otherwise.
    const options = Object.fromEntries(
      Object.entries({ autoRotate, speed, interactive, startAngle }).filter(([, value]) => value !== undefined),
    ) as InfectechLogoOptions;
    const logo = createInfectechLogo(canvas.current, options);
    setReady(logo !== null);
    return () => logo?.destroy();
  }, [autoRotate, speed, interactive, startAngle]);

  return (
    <div className={className} style={{ position: "relative", width: "100%", height: "100%", ...style }}>
      {!ready && (
        <img
          src={poster}
          alt="Infectech logo"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }}
        />
      )}
      <canvas
        ref={canvas}
        role="img"
        aria-label={label}
        tabIndex={interactive === false ? -1 : 0}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: ready ? 1 : 0 }}
      />
    </div>
  );
}
