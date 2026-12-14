"use client";

import { motion, useInView } from "framer-motion";
import { useRef, ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  once?: boolean;
  /** 화면 가장자리에서 얼마나 안쪽에 들어와야 나타날지 */
  margin?: string;
  /** 움직이는 안쪽 요소에 줄 클래스 (flex 레이아웃 등) */
  innerClassName?: string;
}

export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
  once = false,
  margin = "-100px",
  innerClassName,
}: FadeInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: margin as `${number}px` });

  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
    none: { y: 0, x: 0 },
  };

  // 감지용 ref는 움직이지 않는 바깥 div에 둔다.
  // 움직이는 요소 자체를 감지하면 경계에서 들어옴/나감이 반복되며 떨린다.
  return (
    <div ref={ref} className={className}>
      <motion.div
        className={innerClassName}
        initial={{
          opacity: 0,
          y: directions[direction].y,
          x: directions[direction].x,
        }}
        animate={{
          opacity: isInView ? 1 : 0,
          y: isInView ? 0 : directions[direction].y,
          x: isInView ? 0 : directions[direction].x,
        }}
        transition={{
          duration: 0.8,
          delay: delay,
          ease: [0.21, 0.47, 0.32, 0.98],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function FadeInStagger({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, margin: "-100px" }}
      transition={{ staggerChildren: 0.25 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function FadeInStaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 1.0,
            ease: [0.21, 0.47, 0.32, 0.98],
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
