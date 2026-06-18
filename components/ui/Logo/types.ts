import type { SVGProps } from "react";

export interface LogoProps extends SVGProps<SVGSVGElement> {
  /** Width/height in pixels (the mark is square). Defaults to 32. */
  size?: number;
  /** Accessible name. Pass `aria-hidden` instead when purely decorative. */
  title?: string;
}
