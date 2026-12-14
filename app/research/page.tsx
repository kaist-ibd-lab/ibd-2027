import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "../components/FadeIn";
import { sanityFetch } from "@/sanity/lib/client";
import { researchQuery } from "@/sanity/lib/queries";
import type { Research } from "@/sanity/lib/types";

function period(r: Research) {
  const f = (d?: string) => (d ? d.replaceAll("-", ".") : "");
  return [f(r.startDate), f(r.endDate)].filter(Boolean).join(" → ");
}

export default async function ResearchPage() {
  const research = await sanityFetch<Research[]>(researchQuery, []);
  const groups = (["Ongoing", "Finished"] as const).map((status) => ({
    status,
    items: research.filter((r) => r.status === status),
  }));

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-6xl px-6 py-24 md:px-8">
          <FadeIn>
            <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-4">
              Research
            </p>
            <h1 className="max-w-3xl text-3xl font-normal leading-tight tracking-tight md:text-4xl">
              Our research explores the foundations of information design through systematic inquiry and practice.
            </h1>
          </FadeIn>
        </section>

        {groups.map(({ status, items }) =>
          items.length === 0 ? null : (
            <section key={status} className="border-t border-[var(--border)]">
              <div className="mx-auto max-w-6xl px-6 py-24 md:px-8">
                <FadeIn>
                  <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-12">
                    {status} <span className="ml-2">{items.length}</span>
                  </p>
                </FadeIn>
                <FadeInStagger className="space-y-12">
                  {items.map((item) => (
                    <FadeInStaggerItem key={item._id} className="grid gap-4 md:grid-cols-12 md:gap-8">
                      <div className="md:col-span-3 font-mono text-xs text-[var(--muted)] space-y-1">
                        <p>{period(item)}</p>
                        <p>{item.type}</p>
                      </div>
                      <div className="md:col-span-9">
                        <h2 className="text-xl font-normal">{item.title}</h2>
                        {item.funder && (
                          <p className="mt-2 text-sm text-[var(--muted)]">{item.funder}</p>
                        )}
                        {item.keywords && item.keywords.length > 0 && (
                          <p className="mt-3 font-mono text-xs text-[var(--muted)]">
                            {item.keywords.join(" · ")}
                          </p>
                        )}
                      </div>
                    </FadeInStaggerItem>
                  ))}
                </FadeInStagger>
              </div>
            </section>
          ),
        )}
      </main>

      <Footer />
    </div>
  );
}
