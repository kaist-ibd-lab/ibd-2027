import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FadeIn } from "../components/FadeIn";
import { sanityFetch } from "@/sanity/lib/client";
import { publicationsQuery } from "@/sanity/lib/queries";
import type { Publication } from "@/sanity/lib/types";

export const metadata = { title: "Publications | IBD Lab" };

const CATEGORIES = [
  "Refereed Journals (SCI(E), SSCI)",
  "International Journals",
  "Domestic Journals",
  "Conference Articles",
];

const anchor = (c: string) => c.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export default async function PublicationsPage() {
  const publications = await sanityFetch<Publication[]>(publicationsQuery, []);
  const groups = CATEGORIES.map((category) => ({
    category,
    items: publications.filter((p) => p.category === category),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-6xl px-6 py-24 md:px-8">
          <FadeIn>
            <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-4">
              Publications
            </p>
            <h1 className="max-w-3xl text-3xl font-normal leading-tight tracking-tight md:text-4xl">
              Journal articles and conference papers from the IBD Lab.
            </h1>
            <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs">
              {groups.map((g) => (
                <a
                  key={g.category}
                  href={`#${anchor(g.category)}`}
                  className="underline underline-offset-4 hover:text-[var(--muted)]"
                >
                  {g.category} ({g.items.length})
                </a>
              ))}
            </nav>
          </FadeIn>
        </section>

        {groups.map(({ category, items }) => (
          <section
            key={category}
            id={anchor(category)}
            className="border-t border-[var(--border)] scroll-mt-16"
          >
            <div className="mx-auto max-w-6xl px-6 py-24 md:px-8">
              <div className="grid gap-12 md:grid-cols-12">
                <div className="md:col-span-4">
                  <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] md:sticky md:top-24">
                    {category}
                  </p>
                </div>
                <ol className="md:col-span-8 space-y-6">
                  {items.map((pub, i) => (
                    <li key={pub._id} className="grid grid-cols-[2.5rem_1fr] text-sm leading-relaxed">
                      <span className="font-mono text-xs text-[var(--muted)] pt-0.5">{i + 1}.</span>
                      <p>
                        {pub.citation}
                        {pub.link && (
                          <a
                            href={pub.link}
                            target="_blank"
                            rel="noreferrer"
                            className="ml-2 font-mono text-xs underline underline-offset-4 hover:text-[var(--muted)]"
                          >
                            Link
                          </a>
                        )}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        ))}
      </main>

      <Footer />
    </div>
  );
}
