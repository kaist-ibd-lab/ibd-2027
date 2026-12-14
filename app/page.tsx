import Link from "next/link";
import { formatDate } from "@/lib/formatDate";
import { Header } from "./components/Header";
import { Citation } from "./components/Citation";
import { Footer } from "./components/Footer";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "./components/FadeIn";
import { ColorTransitionSection } from "./components/ColorTransitionSection";
import { DefaultThumbnail } from "./components/DefaultThumbnail";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { latestPostsQuery, latestPublicationsQuery, selectedProjectsQuery, siteSettingsQuery } from "@/sanity/lib/queries";
import type { Post, Publication, Research, SiteSettings } from "@/sanity/lib/types";
import { ArrowUpRight } from "./components/ArrowUpRight";

const defaultResearchAreas = ["Computational Design", "Service Design", "HCI", "Smart Cities"];

const peoplePreview = [
  { name: "Kim Minjae", role: "Director" },
  { name: "Lee Soojin", role: "Senior Researcher" },
  { name: "Park Jihoon", role: "Designer" },
  { name: "Choi Yuna", role: "Designer" },
];

export default async function Home() {
  const [news, settings, selectedProjects, publications] = await Promise.all([
    sanityFetch<Post[]>(latestPostsQuery, []),
    sanityFetch<SiteSettings | null>(siteSettingsQuery, null),
    sanityFetch<Research[]>(selectedProjectsQuery, []),
    sanityFetch<Publication[]>(latestPublicationsQuery, []),
  ]);
  const researchAreas = settings?.researchAreas?.length ? settings.researchAreas : defaultResearchAreas;

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-700 ease-out">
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
          {/* 모바일: 인용문을 첫 화면에 */}
          <FadeIn className="md:hidden mb-auto mt-28">
            <p className="text-2xl font-medium leading-tight">
              The essence of technology is by no means anything technological
            </p>
            <p className="mt-3 text-right text-lg font-medium">Martin Heidegger</p>
          </FadeIn>
          <FadeIn>
            <h1 className="text-[16vw] leading-[0.9] tracking-tight lg:text-[13vw] font-normal">
              Information
              <br />
              <FadeIn delay={0.1}>Based Design</FadeIn>
              <FadeIn delay={0.2}>Lab</FadeIn>
            </h1>
          </FadeIn>
        </section>

        {/* Intro: Quote + Research Areas + About */}
        <ColorTransitionSection
          id="intro"
          className="min-h-screen snap-start flex flex-col justify-between px-6 pt-24 pb-16"
        >
          <div className="hidden md:block">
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

          <div className="md:mt-16 grid gap-12 md:grid-cols-3">
            <FadeInStagger className="md:col-span-1">
              <FadeInStaggerItem>
                <div className="font-semibold text-lg mb-4">Research Areas</div>
              </FadeInStaggerItem>
              <div className="border-l border-[var(--foreground)] pl-3.5">
                {researchAreas.map((area) => (
                  <FadeInStaggerItem key={area}>
                    <h3 className="font-medium text-[6vw] md:text-[2.5vw] leading-[1.15]">
                      {area}
                    </h3>
                  </FadeInStaggerItem>
                ))}
              </div>
            </FadeInStagger>
            <div className="md:col-span-2 md:self-end text-lg font-semibold">
              <FadeIn>
                <p className="leading-snug">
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
          <div className="mb-4 flex items-end justify-between gap-4">
            <FadeIn>
              <div className="font-medium text-[8vw] lg:text-[5vw] leading-none">
                Latest News
              </div>
            </FadeIn>
            {/* PC: 썸네일 우측 위 */}
            <Link
              href="/news"
              className="hidden sm:inline text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
            >
              View all <ArrowUpRight />
            </Link>
          </div>
          <FadeInStagger className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:gap-6">
            {news.map((item, i) => (
              <FadeInStaggerItem key={item._id} className={`group ${i === 3 ? "sm:hidden" : ""}`}>
                <Link href={`/news/${item.slug}`} scroll={false} className="block relative w-full aspect-square overflow-hidden bg-gray-300">
                  {!item.thumbnail && <DefaultThumbnail className="absolute inset-0" />}
                  {item.thumbnail && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={urlFor(item.thumbnail).width(900).height(900).fit("crop").auto("format").url()}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover saturate-[0.45] sepia-[0.15] contrast-[0.92] brightness-[0.95] transition-[filter] duration-500 group-hover:filter-none"
                      />
                      {/* 검정 반투명 박스 — 호버 시 사라지며 원색 사진이 보임 */}
                      <div className="absolute inset-0 bg-black/55 transition-opacity duration-500 group-hover:opacity-0" />
                    </>
                  )}
                  <div className="relative flex h-full flex-col justify-between p-3 md:p-4 text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)]">
                    <h3 className="font-semibold text-sm leading-tight line-clamp-4 md:text-lg md:leading-tight md:line-clamp-5">
                      {item.title}
                    </h3>
                    <p className="self-end font-semibold text-sm md:text-lg">
                      {formatDate(item.date)}
                    </p>
                  </div>
                </Link>
              </FadeInStaggerItem>
            ))}
          </FadeInStagger>
          {/* 모바일: 썸네일 아래 */}
          <Link
            href="/news"
            className="mt-6 self-start text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-60 sm:hidden"
          >
            View all <ArrowUpRight />
          </Link>
        </ColorTransitionSection>

        {/* Projects Preview Section */}
        <section id="projects" className="min-h-screen snap-start flex items-end">
          <div className="w-full mx-auto max-w-6xl px-6 pt-24 pb-16 md:px-8">
            <div className="grid gap-12 md:grid-cols-12">
              <FadeIn className="md:col-span-4">
                <h2 className="text-2xl md:text-3xl font-medium tracking-tight">
                  Research Projects
                </h2>
              </FadeIn>
              <div className="md:col-span-8">
                <FadeInStagger className="grid gap-8 sm:grid-cols-2">
                  {selectedProjects.map((project) => (
                    <FadeInStaggerItem key={project._id} className="group">
                      <Link href="/projects" className="block">
                        <div className="relative aspect-[16/9] bg-[var(--border)] mb-3 overflow-hidden">
                          {project.thumbnail ? (
                            <>
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={urlFor(project.thumbnail).width(960).height(540).fit("crop").auto("format").url()}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                              {/* 어두운 반투명 레이어 */}
                              <div className="absolute inset-0 bg-black/30" />
                            </>
                          ) : (
                            <DefaultThumbnail className="h-full w-full" />
                          )}
                        </div>
                        <p className="font-mono text-xs text-[var(--muted)]">
                          {project.status === "Ongoing" ? "Ongoing" : project.endDate?.slice(0, 4)}
                          {project.funder && ` · ${project.funder}`}
                        </p>
                        <h3 className="mt-1 text-base font-medium leading-tight">{project.title}</h3>
                      </Link>
                    </FadeInStaggerItem>
                  ))}
                </FadeInStagger>
                <FadeIn delay={0.3}>
                  <Link
                    href="/projects"
                    className="mt-8 inline-block text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
                  >
                    View all <ArrowUpRight />
                  </Link>
                </FadeIn>
              </div>
            </div>
          </div>
        </section>

        {/* Publications Preview Section */}
        <section id="publications" className="min-h-screen snap-start flex items-center">
          <div className="w-full mx-auto max-w-6xl px-6 py-24 md:px-8">
            <div className="grid gap-12 md:grid-cols-12">
              <FadeIn className="md:col-span-4">
                <h2 className="text-2xl md:text-3xl font-medium tracking-tight">
                  Recent Publications
                </h2>
              </FadeIn>
              <div className="md:col-span-8">
                <FadeInStagger className="divide-y divide-[var(--foreground)]/15 border-y border-[var(--foreground)]/15">
                  {publications.map((pub) => (
                    <FadeInStaggerItem key={pub._id} className="py-5 text-sm leading-relaxed md:text-base">
                      <Citation pub={pub} />
                    </FadeInStaggerItem>
                  ))}
                </FadeInStagger>
                <Link
                  href="/publications"
                  className="mt-8 inline-block text-sm font-semibold underline underline-offset-4 transition-opacity hover:opacity-60"
                >
                  View all <ArrowUpRight />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="snap-start px-6 py-24">
          <FadeIn>
            <p className="font-medium text-[8vw] lg:text-[4vw] leading-none">
              If you are interested in our lab, please do not hesitate to
              contact us.
            </p>
          </FadeIn>
          <div className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-3 text-sm font-semibold">
            <Link
              href="/contact"
              className="underline underline-offset-4 transition-opacity hover:opacity-60"
            >
              More contact info <ArrowUpRight />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
