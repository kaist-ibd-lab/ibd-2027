import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FadeIn } from "../components/FadeIn";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] md:flex md:h-screen md:flex-col">
      <Header />

      <main className="pt-24 md:flex md:min-h-0 md:flex-1 md:flex-col">
        <section className="mx-auto w-full max-w-6xl px-6 pt-24 pb-8 md:px-8">
          <FadeIn>
            <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-4">
              Contact
            </p>
            <h1 className="max-w-3xl text-2xl md:text-3xl font-medium tracking-tight">
              We are open to collaborations, research partnerships, and inquiries.
            </h1>
          </FadeIn>
        </section>

        <section className="border-t border-[var(--border)] md:min-h-0 md:flex-1">
          <div className="mx-auto max-w-6xl px-6 pt-12 pb-24 md:h-full md:px-8 md:pb-0">
            <div className="grid gap-16 md:h-full md:grid-cols-2">
              <FadeIn>
                <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-6">
                  Inquiries
                </p>
                <a
                  href="mailto:jihyunlee@kaist.ac.kr"
                  className="text-xl underline underline-offset-4 transition-colors hover:text-[var(--muted)]"
                >
                  jihyunlee@kaist.ac.kr
                </a>
                <p className="mt-8 text-base leading-relaxed text-[var(--muted)]">
                  For project inquiries, collaboration proposals, or general questions about our work.
                </p>
              </FadeIn>

              <FadeIn delay={0.1} className="md:flex md:min-h-0 md:flex-col">
                <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-6">
                  Location
                </p>
                <p className="text-base leading-relaxed">
                  3321, N25, 291 Daehak-ro, Yuseong-gu,
                  <br />
                  Daejeon, Republic of Korea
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
