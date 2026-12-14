import { Header } from "../components/Header";
import { Citation } from "../components/Citation";
import { Footer } from "../components/Footer";
import { getSiteSettings } from "@/sanity/lib/settings";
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
  const settings = await getSiteSettings();
  const publications = await sanityFetch<Publication[]>(publicationsQuery, []);
  const groups = CATEGORIES.map((category) => ({
    category,
    items: publications.filter((p) => p.category === category),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-6xl px-6 pt-8 pb-8 md:px-8 md:pt-24">
          <FadeIn>
            <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-4">
              Publications
            </p>
            <h1 className="max-w-3xl text-2xl md:text-3xl font-medium tracking-tight whitespace-pre-line">
              {settings.publicationsIntro}
            </h1>
          </FadeIn>
        </section>

        {groups.map(({ category, items }) => (
          <section
            key={category}
            id={anchor(category)}
            className="border-t border-[var(--border)] scroll-mt-16"
          >
            <div className="mx-auto max-w-6xl px-6 pt-12 pb-24 md:px-8">
              <div className="grid gap-8 md:grid-cols-12 md:gap-12">
                <div className="md:col-span-4">
                  <h2 className="text-2xl md:text-3xl font-medium tracking-tight md:sticky md:top-24">
                    {category}
                  </h2>
                </div>
                <ol className="md:col-span-8 space-y-6">
                  {items.map((pub, i) => (
                    <li key={pub._id} className="grid grid-cols-[2.5rem_1fr] text-sm leading-relaxed">
                      <span className="font-mono text-xs text-[var(--muted)] pt-0.5">{i + 1}.</span>
                      <p>
                        <Citation pub={pub} />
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
