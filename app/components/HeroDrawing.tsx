"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * 첫 화면 배경의 도면 같은 선 그래픽.
 * 선이 하나씩 그려졌다가 같은 순서로 지워지기를 반복합니다.
 * 좌표는 % 단위라 화면 크기에 맞춰 늘어납니다.
 */

const CYCLE = 12; // 한 번 그렸다 지우는 데 걸리는 시간(초)
const DRAW = 1.6; // 선 하나가 그려지는 시간
const ERASE = 1.2; // 선 하나가 지워지는 시간
const ERASE_START = 7.2; // 지우기 시작 시점
const SPEED = 1.5; // 전체 재생 속도 배율 (클수록 빠름)

type Line = { x1: string; y1: string; x2: string; y2: string; dashed?: boolean };
/** r: % 문자열, 또는 { w } = 화면 폭 대비 비율(기준선에 정확히 닿게 할 때) */
type Circle = { cx: string; cy: string; r: string | { w: number } };
type Label = { x: string; y: string; text: string; anchor?: "start" | "middle" | "end" };

type Item =
  | ({ kind: "line"; at: number } & Line)
  | ({ kind: "circle"; at: number } & Circle)
  | ({ kind: "label"; at: number } & Label);

// at: 그리기 시작 시점(초)
const ITEMS: Item[] = [
  // 기준선
  { kind: "line", at: 0.2, x1: "0%", y1: "24%", x2: "100%", y2: "24%" },
  { kind: "line", at: 0.6, x1: "70%", y1: "0%", x2: "70%", y2: "100%" },
  { kind: "line", at: 1.0, x1: "0%", y1: "78%", x2: "100%", y2: "78%" },
  { kind: "line", at: 1.4, x1: "40%", y1: "8%", x2: "40%", y2: "92%" },
  // 원과 대각선
  // 동심원: 안쪽은 오른쪽 점선 치수선(84%)에, 바깥은 왼쪽 기준선(40%)에 닿음
  { kind: "circle", at: 2.0, cx: "70%", cy: "24%", r: { w: 0.14 } },
  { kind: "circle", at: 2.3, cx: "70%", cy: "24%", r: { w: 0.3 } },
  { kind: "line", at: 2.6, x1: "40%", y1: "78%", x2: "70%", y2: "24%" },
  { kind: "circle", at: 3.0, cx: "40%", cy: "78%", r: "0.9%" },
  { kind: "circle", at: 3.1, cx: "70%", cy: "24%", r: "0.9%" },
  // 치수선
  { kind: "line", at: 3.4, x1: "40%", y1: "13%", x2: "70%", y2: "13%", dashed: true },
  { kind: "line", at: 3.5, x1: "40%", y1: "11%", x2: "40%", y2: "15%" },
  { kind: "line", at: 3.5, x1: "70%", y1: "11%", x2: "70%", y2: "15%" },
  { kind: "line", at: 3.8, x1: "84%", y1: "24%", x2: "84%", y2: "78%", dashed: true },
  { kind: "line", at: 3.9, x1: "82.5%", y1: "24%", x2: "85.5%", y2: "24%" },
  { kind: "line", at: 3.9, x1: "82.5%", y1: "78%", x2: "85.5%", y2: "78%" },
  // 표기
  { kind: "label", at: 4.8, x: "1.5%", y: "22.5%", text: "A", anchor: "start" },
  { kind: "label", at: 4.9, x: "1.5%", y: "76.5%", text: "B", anchor: "start" },
];

function timing(at: number, index: number) {
  const eraseAt = ERASE_START + index * 0.12;
  const t = [0, at, at + DRAW, eraseAt, eraseAt + ERASE, CYCLE].map((v) =>
    Math.min(v / CYCLE, 1)
  );
  return {
    times: t,
    transition: {
      duration: CYCLE / SPEED,
      times: t,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  };
}

export function HeroDrawing() {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-svh w-full md:bottom-0 md:h-full text-[var(--foreground)] opacity-30"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
    >
      {ITEMS.map((item, i) => {
        const { transition } = timing(item.at, i);
        const draw = reduce
          ? {}
          : {
              initial: { pathLength: 0, opacity: 0 },
              animate: { pathLength: [0, 0, 1, 1, 0, 0], opacity: [0, 1, 1, 1, 1, 0] },
              transition,
            };
        const fade = reduce
          ? {}
          : {
              initial: { opacity: 0 },
              animate: { opacity: [0, 0, 1, 1, 0, 0] },
              transition,
            };

        if (item.kind === "line") {
          const { x1, y1, x2, y2, dashed } = item;
          if (dashed) {
            // 점선은 pathLength와 겹치므로, 그려지는 실선을 마스크로 써서 점선을 드러낸다
            const id = `hero-dash-${i}`;
            return (
              <g key={i}>
                <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                  <motion.line x1={x1} y1={y1} x2={x2} y2={y2} stroke="white" strokeWidth={4} {...draw} />
                </mask>
                <line x1={x1} y1={y1} x2={x2} y2={y2} strokeDasharray="4 4" mask={`url(#${id})`} />
              </g>
            );
          }
          return <motion.line key={i} x1={x1} y1={y1} x2={x2} y2={y2} vectorEffect="non-scaling-stroke" {...draw} />;
        }
        if (item.kind === "circle") {
          const { cx, cy, r } = item;
          const radius = typeof r === "string" ? r : width * r.w;
          if (!radius) return null; // 폭을 재기 전에는 그리지 않음
          return <motion.circle key={i} cx={cx} cy={cy} r={radius} vectorEffect="non-scaling-stroke" {...draw} />;
        }
        return (
          <motion.text
            key={i}
            x={item.x}
            y={item.y}
            textAnchor={item.anchor}
            fill="currentColor"
            stroke="none"
            className="text-[11px] font-semibold tracking-wide"
            {...fade}
          >
            {item.text}
          </motion.text>
        );
      })}
    </svg>
  );
}
