import { PortableText, type PortableTextComponents } from "next-sanity";
import type { Publication } from "@/sanity/lib/types";

const components: PortableTextComponents = {
  block: { normal: ({ children }) => <>{children}</> },
  marks: {
    em: ({ children }) => <em className="italic">{children}</em>,
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-[var(--foreground)]/30 underline-offset-4 transition-colors hover:decoration-[var(--foreground)]"
      >
        {children}
      </a>
    ),
  },
};

/** 서식 있는 인용문(이탤릭·링크)을 보여주고, 인용문에 링크가 없으면 DOI 버튼을 붙입니다. */
export function Citation({ pub }: { pub: Publication }) {
  const rich = pub.citationRich;
  const hasInlineLink = rich?.some((b) => Array.isArray(b.markDefs) && b.markDefs.some((d) => d._type === "link"));

  return (
    <>
      {rich?.length ? <PortableText value={rich} components={components} /> : pub.citation}
      {pub.link && !hasInlineLink && (
        <a
          href={pub.link}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 whitespace-nowrap font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
        >
          DOI ↗
        </a>
      )}
    </>
  );
}
