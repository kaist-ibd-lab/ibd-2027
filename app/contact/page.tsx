import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { getSiteSettings } from "@/sanity/lib/settings";
import { FadeIn } from "../components/FadeIn";

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <div className="min-h-screen bg-[var(--background)] md:flex md:min-h-svh md:flex-col">
      <Header />

      <main className="pt-24 md:flex md:flex-1 md:flex-col">
        <section className="mx-auto w-full max-w-6xl px-6 pt-8 pb-8 md:px-8 md:pt-24">
          <FadeIn>
            <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-4">
              Contact
            </p>
            <h1 className="max-w-3xl text-2xl md:text-3xl font-medium tracking-tight whitespace-pre-line">
              {settings.contactIntro}
            </h1>
          </FadeIn>
        </section>

        <section className="border-t border-[var(--border)] md:flex md:flex-1 md:flex-col">
          <div className="mx-auto w-full max-w-6xl px-6 pt-12 pb-24 md:flex md:flex-1 md:flex-col md:px-8 md:pb-0">
            <div className="grid gap-16 md:flex-1 md:grid-cols-2">
              <FadeIn>
                <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-6">
                  Inquiries
                </p>
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="text-xl underline underline-offset-4 transition-colors hover:text-[var(--muted)]"
                >
                  {settings.contactEmail}
                </a>
                <p className="mt-8 text-base leading-relaxed text-[var(--muted)] whitespace-pre-line">
                  {settings.contactNote}
                </p>
              </FadeIn>

              <FadeIn delay={0.1} className="md:flex md:flex-col" innerClassName="md:flex md:flex-1 md:flex-col">
                <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-6">
                  Location
                </p>
                <p className="text-base leading-relaxed whitespace-pre-line">
                  {settings.address}
                </p>
                <div className="mt-6 aspect-[4/3] w-full overflow-hidden bg-[var(--border)] md:aspect-auto md:min-h-[180px] md:flex-1">
                  <iframe
                    title="IBD Lab location map"
                    src="https://maps.google.com/maps?q=KAIST%20N25%2C%20291%20Daehak-ro%2C%20Yuseong-gu%2C%20Daejeon&z=16&output=embed"
                    className="h-full w-full border-0 grayscale"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

      </main>

      <Footer className="mt-40 md:mt-12" />
    </div>
  );
}
