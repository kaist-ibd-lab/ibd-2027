import { PortableText, type PortableTextComponents } from "next-sanity";
import type { Publication } from "@/sanity/lib/types";
import { ArrowUpRight } from "./ArrowUpRight";

const components: PortableTextComponents = {
  block: { normal: ({ children }) => <>{children}</> },
  marks: {
    em: ({ children }) => <em className="italic">{children}</em>,
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    // 본문 하이퍼링크는 쓰지 않고, 링크는 아래 버튼으로만 보여줍니다.
    link: ({ children }) => <>{children}</>,
  },
};

/** 서식 있는 인용문(이탤릭)을 보여주고, 링크는 끝에 DOI ↗ / Link ↗ 버튼으로 붙입니다. */
export function Citation({ pub }: { pub: Publication }) {
  const rich = pub.citationRich;
  const inlineHref = rich
    ?.flatMap((b) => (Array.isArray(b.markDefs) ? b.markDefs : []))
    .find((d) => d._type === "link" && typeof d.href === "string")?.href as string | undefined;
  const isDoiUrl = (u?: string) => !!u && /doi\.org\//i.test(u);
  // DOI가 있으면 DOI를 우선하고, 없으면 옛 사이트 링크를 씁니다.
  const href = isDoiUrl(pub.link) ? pub.link : inlineHref || pub.link;
  const isDoi = isDoiUrl(href);

  return (
    <>
      {rich?.length ? <PortableText value={rich} components={components} /> : null}
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 whitespace-nowrap font-semibold text-[var(--muted)] underline underline-offset-4 transition-colors hover:text-[var(--foreground)]"
        >
          {isDoi ? "DOI" : "Link"} <ArrowUpRight />
        </a>
      )}
    </>
  );
}
