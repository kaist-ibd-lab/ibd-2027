import Link from "next/link";
import { formatDate } from "@/lib/formatDate";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { getSiteSettings } from "@/sanity/lib/settings";
import { DefaultThumbnail } from "../components/DefaultThumbnail";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "../components/FadeIn";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { allPostsQuery } from "@/sanity/lib/queries";
import type { Post } from "@/sanity/lib/types";

export const metadata = { title: "News | IBD Lab" };

export default async function NewsPage() {
  const settings = await getSiteSettings();
  const posts = await sanityFetch<Post[]>(allPostsQuery, []);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-6xl px-6 pt-8 pb-8 md:px-8 md:pt-24">
          <FadeIn>
            <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-4">
              News
            </p>
            <h1 className="max-w-3xl text-2xl md:text-3xl font-medium tracking-tight whitespace-pre-line">
              {settings.newsIntro}
            </h1>
          </FadeIn>
        </section>

        <section className="border-t border-[var(--border)]">
          <div className="mx-auto max-w-6xl px-6 pt-12 pb-24 md:px-8">
            <FadeInStagger className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <FadeInStaggerItem key={post._id} className="group">
                  <Link href={`/news/${post.slug}`} scroll={false} className="block">
                    <div className="aspect-[4/3] overflow-hidden bg-gray-300 mb-4">
                      {post.thumbnail ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={urlFor(post.thumbnail).width(900).height(675).fit("crop").auto("format").url()}
                          alt=""
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <DefaultThumbnail className="h-full w-full" />
                      )}
                    </div>
                    <p className="font-mono text-xs text-[var(--muted)]">
                      {formatDate(post.date)}
                    </p>
                    <h2 className="mt-2 text-lg font-medium leading-snug">
                      {post.title}
                    </h2>
                  </Link>
                </FadeInStaggerItem>
              ))}
            </FadeInStagger>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
