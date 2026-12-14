"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import { useRef, ReactNode } from "react";

interface ColorTransitionSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  startBg?: string;
  endBg?: string;
  startText?: string;
  endText?: string;
}

function interpolateColor(color1: string, color2: string, progress: number): string {
  const hex1 = color1.replace("#", "");
  const hex2 = color2.replace("#", "");

  const r1 = parseInt(hex1.substring(0, 2), 16);
  const g1 = parseInt(hex1.substring(2, 4), 16);
  const b1 = parseInt(hex1.substring(4, 6), 16);

  const r2 = parseInt(hex2.substring(0, 2), 16);
  const g2 = parseInt(hex2.substring(2, 4), 16);
  const b2 = parseInt(hex2.substring(4, 6), 16);

  const r = Math.round(r1 + (r2 - r1) * progress);
  const g = Math.round(g1 + (g2 - g1) * progress);
  const b = Math.round(b1 + (b2 - b1) * progress);

  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

export function ColorTransitionSection({
  children,
  className = "",
  id,
  startBg = "#e6e6e6",
  endBg = "#1a1a1a",
  startText = "#1a1a1a",
  endText = "#e6e6e6",
}: ColorTransitionSectionProps) {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const bgColor = interpolateColor(startBg, endBg, progress);
    const textColor = interpolateColor(startText, endText, progress);

    document.documentElement.style.setProperty("--background", bgColor);
    document.documentElement.style.setProperty("--foreground", textColor);
  });

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
