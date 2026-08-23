import type { CSSProperties, ReactNode } from "react";
import { useInView } from "../hooks";

interface RevealProps {
  children: ReactNode;
  variant?: "up" | "left" | "right" | "scale";
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

/** Scroll-triggered reveal wrapper (IntersectionObserver, fires once). */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  style,
}: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-reveal={variant}
      className={`${className} ${inView ? "is-in" : ""}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  );
}
