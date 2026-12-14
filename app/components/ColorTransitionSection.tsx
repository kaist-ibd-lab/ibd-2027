"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

interface ColorTransitionSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  /** 이 섹션 위쪽(이전 섹션)에 있을 때의 색 */
  startBg?: string;
  startText?: string;
  /** 이 섹션이 화면을 절반 이상 차지할 때의 색 */
  endBg?: string;
  endText?: string;
}

function setColors(bg: string, text: string) {
  document.documentElement.style.setProperty("--background", bg);
  document.documentElement.style.setProperty("--foreground", text);
}

/**
 * 섹션이 화면의 절반 이상을 차지하면 배경/글자색을 end 값으로 바꾸고,
 * 위로 되돌아가 섹션이 화면 아래로 내려가면 start 값으로 되돌립니다.
 * 전환 자체는 globals.css의 transition으로 부드럽게 처리됩니다.
 */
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
  const inView = useInView(ref, { amount: 0.5 });
  const wasInView = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (inView) {
      setColors(endBg, endText);
    } else if (wasInView.current && el.getBoundingClientRect().top > 0) {
      // 보이던 섹션이 화면 아래로 벗어남 = 위로 스크롤해서 이전 섹션으로 돌아감
      setColors(startBg, startText);
    }
    wasInView.current = inView;
  }, [inView, startBg, endBg, startText, endText]);

  // 다른 페이지로 이동하면 기본(밝은) 색으로 되돌림
  useEffect(() => () => setColors("#e6e6e6", "#1a1a1a"), []);

  return (
    <section ref={ref} id={id} className={className}>
      {children}
    </section>
  );
}
