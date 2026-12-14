import { PortableText, type PortableTextComponents } from "next-sanity";
import { formatDate } from "@/lib/formatDate";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/sanity/lib/image";
import type { Post } from "@/sanity/lib/types";

const components: PortableTextComponents = {
  types: {
    image: ({ value }: { value: SanityImageSource & { caption?: string } }) => (
      <figure className="my-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={urlFor(value).width(1600).fit("max").auto("format").url()}
          alt={value.caption ?? ""}
          className="w-full h-auto"
        />
        {value.caption && (
          <figcaption className="mt-2 text-sm text-[var(--muted)]">{value.caption}</figcaption>
        )}
      </figure>
    ),
  },
  block: {
    h2: ({ children }) => <h2 className="mt-12 mb-4 text-2xl font-medium">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 mb-3 text-xl font-medium">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-current pl-4">{children}</blockquote>
    ),
    normal: ({ children }) => <p className="my-4 leading-relaxed">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="my-4 list-disc pl-6 space-y-1">{children}</ul>,
    number: ({ children }) => <ol className="my-4 list-decimal pl-6 space-y-1">{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noreferrer"
        className="underline underline-offset-4 break-all hover:text-[var(--muted)]"
      >
        {children}
      </a>
    ),
  },
};

/** 뉴스 상세 내용 — 전체 페이지와 바텀시트에서 같이 씁니다. */
export function PostArticle({ post }: { post: Post }) {
  // 대표 이미지는 맨 위에 크게 보여주고, 본문 안의 같은 이미지는 중복이라 뺍니다.
  const thumbRef = (post.thumbnail as { asset?: { _ref?: string } } | undefined)?.asset?._ref;
  const body = post.body?.filter(
    (b) => !(b._type === "image" && thumbRef && (b as { asset?: { _ref?: string } }).asset?._ref === thumbRef),
  );

  return (
    <article className="mx-auto max-w-3xl">
      <p className="font-mono text-xs text-[var(--muted)]">
        {[formatDate(post.date), post.location]
          .filter(Boolean)
          .join(" · ")}
      </p>
      <h1 className="mt-4 text-3xl font-medium leading-tight tracking-tight md:text-5xl">
        {post.title}
      </h1>
      {post.description && (
        <p className="mt-4 text-lg text-[var(--muted)]">{post.description}</p>
      )}
      {post.thumbnail && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={urlFor(post.thumbnail).width(1600).fit("max").auto("format").url()}
          alt=""
          className="mt-10 w-full h-auto"
        />
      )}
      {body && body.length > 0 && (
        <div className="mt-10 text-base">
          <PortableText value={body} components={components} />
        </div>
      )}
    </article>
  );
}
