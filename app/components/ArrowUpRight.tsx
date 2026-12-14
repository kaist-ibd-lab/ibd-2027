/** 외부 링크 표시용 ↗ 화살표. 폰트 글리프보다 길게, 글자 크기를 따라가요. */
export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="square"
      aria-hidden="true"
      className={`inline-block h-[0.75em] w-[0.75em] align-[0.02em] ${className}`}
    >
      <path d="M2 10 L10 2 M3.5 2 H10 V8.5" />
    </svg>
  );
}

/** "View all →" 등 내부 이동용 → 화살표. ArrowUpRight와 같은 선 굵기. */
export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="square"
      aria-hidden="true"
      className={`inline-block h-[0.75em] w-[0.875em] align-[0.02em] ${className}`}
    >
      <path d="M1 6 H12.5 M8 1.5 L12.5 6 L8 10.5" />
    </svg>
  );
}
