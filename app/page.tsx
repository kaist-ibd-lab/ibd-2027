import Link from "next/link";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "./components/FadeIn";
import { ColorTransitionSection } from "./components/ColorTransitionSection";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { latestPostsQuery, siteSettingsQuery } from "@/sanity/lib/queries";
import type { Post, SiteSettings } from "@/sanity/lib/types";

const defaultResearchAreas = ["Computational Design", "Service Design", "HCI", "Smart Cities"];

const researchPreview = [
  { title: "Data Narratives", year: "2024" },
  { title: "Systems Thinking in Design", year: "2024" },
  { title: "Typography as Information", year: "2023" },
];

const projectsPreview = [
  { title: "Seoul Urban Data Archive", category: "Data Visualization", year: "2024" },
  { title: "Temporal Mapping Project", category: "Research", year: "2024" },
];

const peoplePreview = [
  { name: "Kim Minjae", role: "Director" },
  { name: "Lee Soojin", role: "Senior Researcher" },
  { name: "Park Jihoon", role: "Designer" },
  { name: "Choi Yuna", role: "Designer" },
];

export default async function Home() {
  const [news, settings] = await Promise.all([
    sanityFetch<Post[]>(latestPostsQuery, []),
    sanityFetch<SiteSettings | null>(siteSettingsQuery, null),
  ]);
  const researchAreas = settings?.researchAreas?.length ? settings.researchAreas : defaultResearchAreas;

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="snap-start flex flex-col justify-end w-full h-screen mx-auto px-6 py-24 md:px-8 md:py-32">
          <div className="absolute top-0 right-0 pt-16 px-6">
            <FadeIn>
              <div className="font-medium text-[8vw] lg:text-[5vw] leading-none">
                GSCT KAIST
              </div>
            </FadeIn>
          </div>
          <FadeIn>
            <h1 className="text-[17vw] leading-[0.9] tracking-tight md:text-4xl lg:text-[13vw] font-normal">
              Information
              <br />
              <FadeIn delay={0.1} className="hidden sm:block">
                Based Design{" "}
              </FadeIn>
              <FadeIn delay={0.2}>Lab</FadeIn>
            </h1>
          </FadeIn>
        </section>

        {/* Intro: Quote + Research Areas + About */}
        <ColorTransitionSection
          id="intro"
          className="min-h-screen snap-start flex flex-col justify-between px-6 pt-24 pb-16"
        >
          <div>
            <FadeIn>
              <div className="font-medium text-[8vw] lg:text-[4vw] leading-none mb-4">
                The essence of technology is by no means anything technological
              </div>
            </FadeIn>
            <FadeIn>
              <div className="text-right font-medium text-[6vw] lg:text-[3vw] leading-none">
                Martin Heidegger
              </div>
            </FadeIn>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            <FadeInStagger className="md:col-span-1">
              <FadeInStaggerItem>
                <div className="font-semibold text-lg mb-4">Research Areas</div>
              </FadeInStaggerItem>
              <div className="border-l-2 border-[var(--foreground)] pl-4">
                {researchAreas.map((area) => (
                  <FadeInStaggerItem key={area}>
                    <h3 className="font-medium text-[6vw] md:text-[2.5vw] leading-[1.15]">
                      {area}
                    </h3>
                  </FadeInStaggerItem>
                ))}
              </div>
            </FadeInStagger>
            <div className="md:col-span-2 text-lg font-semibold">
              <FadeIn>
                <p className="leading-relaxed">
                  We focus on the Computational Design research field that aims
                  to explore ways of juxtaposing computational approaches and
                  applications with professional practice and theory in design.
                  Therefore, the researchers are investigating to make the
                  design environment more intelligent and easy to use through
                  applying computational approaches such as artificial
                  intelligence (AI) and human-computer interaction (HCI) on the
                  basis of three related foundation fields: cognitive science,
                  mathematics, and design theory. These explorations result in
                  computer-based frameworks or systems contributing to the
                  enhancement of calculability using algorithmic and/or
                  heuristic computational methods. In other words, the IBD
                  research focus is on &apos;computational culture&apos; as an
                  extension of computational design.
                </p>
              </FadeIn>
            </div>
          </div>
        </ColorTransitionSection>

        {/* Latest News Section */}
        <ColorTransitionSection
          id="news"
          className="h-screen px-6 pb-16 flex flex-col justify-end snap-start"
          startBg="#1a1a1a"
          endBg="#e6e6e6"
          startText="#e6e6e6"
          endText="#1a1a1a"
        >
          <FadeIn>
            <div className="font-medium text-[8vw] lg:text-[5vw] leading-none mb-4">
              Latest News
            </div>
          </FadeIn>
          <FadeInStagger className="flex gap-6">
            {news.map((item) => (
              <FadeInStaggerItem key={item._id} className="group">
                <div className="relative w-[calc(33.3333vw-2rem)] aspect-square overflow-hidden bg-gray-300">
                  {item.thumbnail && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={urlFor(item.thumbnail).width(900).height(900).fit("crop").auto("format").url()}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}
                  <div className={`relative p-4 ${item.thumbnail ? "text-white bg-gradient-to-b from-black/50 to-transparent" : ""}`}>
                    <p className="font-mono text-xs mb-1">{item.date?.replaceAll("-", ".")}</p>
                    <h3 className="font-semibold text-lg group-hover:underline underline-offset-4">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
        </ColorTransitionSection>

        {/* Research Preview Section */}
        <section id="research" className="min-h-screen snap-start flex items-center">
          <div className="w-full mx-auto max-w-6xl px-6 py-24 md:px-8">
            <div className="grid gap-12 md:grid-cols-12">
              <FadeIn className="md:col-span-4">
                <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)]">
                  Research
                </p>
              </FadeIn>
              <div className="md:col-span-8">
                <FadeInStagger className="space-y-6">
                  {researchPreview.map((item) => (
                    <FadeInStaggerItem
                      key={item.title}
                      className="flex items-center justify-between"
                    >
                      <p className="text-base">{item.title}</p>
                      <span className="font-mono text-xs text-[var(--muted)]">
                        {item.year}
                      </span>
                    </FadeInStaggerItem>
                  ))}
                </FadeInStagger>
                <FadeIn delay={0.3}>
                  <Link
                    href="/research"
                    className="mt-8 inline-block font-mono text-xs tracking-wide underline underline-offset-4 transition-colors hover:text-[var(--muted)]"
                  >
                    View all research
                  </Link>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Preview Section */}
        <section id="projects" className="min-h-screen snap-start flex items-center">
          <div className="w-full mx-auto max-w-6xl px-6 py-24 md:px-8">
            <div className="grid gap-12 md:grid-cols-12">
              <FadeIn className="md:col-span-4">
                <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)]">
                  Selected Projects
                </p>
              </FadeIn>
              <div className="md:col-span-8">
                <FadeInStagger className="grid gap-8 sm:grid-cols-2">
                  {projectsPreview.map((project) => (
                    <FadeInStaggerItem
                      key={project.title}
                      className="group cursor-pointer"
                    >
                      <div className="aspect-[4/3] bg-[var(--border)] mb-4 transition-colors group-hover:bg-[#d8d8d8]" />
                      <h3 className="text-sm font-normal">{project.title}</h3>
                      <p className="mt-1 font-mono text-xs text-[var(--muted)]">
                        {project.category}
                      </p>
                    </FadeInStaggerItem>
                  ))}
                </FadeInStagger>
                <FadeIn delay={0.3}>
                  <Link
                    href="/projects"
                    className="mt-8 inline-block font-mono text-xs tracking-wide underline underline-offset-4 transition-colors hover:text-[var(--muted)]"
                  >
                    View all projects
                  </Link>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Preview Section */}
        <section id="contact" className="min-h-screen snap-start flex items-center">
          <div className="w-full mx-auto max-w-6xl px-6 py-24 md:px-8">
            <div className="grid gap-12 md:grid-cols-12">
              <FadeIn className="md:col-span-4">
                <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)]">
                  Contact
                </p>
              </FadeIn>
              <div className="md:col-span-8">
                <FadeIn>
                  <p className="text-lg leading-relaxed">
                    If you are interested in our lab, please do not hesitate to
                    contact us.
                  </p>
                </FadeIn>
                <FadeIn delay={0.1}>
                  <a
                    href="mailto:contact@ibdlab.kr"
                    className="mt-6 inline-block text-base underline underline-offset-4 transition-colors hover:text-[var(--muted)]"
                  >
                    jihyunlee@kaist.ac.kr
                  </a>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <Link
                    href="/contact"
                    className="mt-8 block font-mono text-xs tracking-wide underline underline-offset-4 transition-colors hover:text-[var(--muted)]"
                  >
                    More contact info
                  </Link>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
