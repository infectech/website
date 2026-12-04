export interface InfectechLogoOptions {
  /** Turn on its own. Defaults to true, or false when the visitor prefers reduced motion. */
  autoRotate?: boolean;
  /** Auto-rotation speed in degrees per second. Default 36 (one turn in 10 s). */
  speed?: number;
  /** Let visitors drag (and use arrow keys) to rotate. Default true. */
  interactive?: boolean;
  /** Starting angle in degrees. Default 24. */
  startAngle?: number;
}

export interface InfectechLogoHandle {
  setAutoRotate(value: boolean): void;
  destroy(): void;
}

/** Returns null when WebGL is unavailable. */
export function createInfectechLogo(
  canvas: HTMLCanvasElement,
  options?: InfectechLogoOptions,
): InfectechLogoHandle | null;
