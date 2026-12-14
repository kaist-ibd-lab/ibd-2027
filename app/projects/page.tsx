import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { getSiteSettings } from "@/sanity/lib/settings";
import { ProjectThumbnail } from "../components/ProjectThumbnail";
import { ArrowUpRight } from "../components/ArrowUpRight";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "../components/FadeIn";
import { sanityFetch } from "@/sanity/lib/client";
import { withVideoThumbnails } from "@/lib/youtube";
import { projectsQuery } from "@/sanity/lib/queries";
import type { Research } from "@/sanity/lib/types";

export default async function ProjectsPage() {
  const settings = await getSiteSettings();
  const projects = await withVideoThumbnails(await sanityFetch<Research[]>(projectsQuery, []));
  const groups = [
    { title: "Ongoing", items: projects.filter((p) => p.status === "Ongoing") },
    {
      title: "Finished",
      items: projects.filter((p) => p.status !== "Ongoing"),
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-6xl px-6 pt-8 pb-8 md:px-8 md:pt-24">
          <FadeIn>
            <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-4">
              Projects
            </p>
            <h1 className="max-w-3xl text-2xl md:text-3xl font-medium tracking-tight whitespace-pre-line">
              {settings.projectsIntro}
            </h1>
          </FadeIn>
        </section>

        {groups.map(({ title, items }) =>
          items.length === 0 ? null : (
            <section key={title} className="border-t border-[var(--border)]">
              <div className="mx-auto max-w-6xl px-6 pt-12 pb-24 md:px-8">
                <FadeIn>
                  <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-12">
                    {title}
                  </h2>
                </FadeIn>
                <FadeInStagger className="grid gap-12 sm:grid-cols-2">
                  {items.map((project) => (
                    <FadeInStaggerItem key={project._id} className="group">
                      {project.videoUrl ? (
                        <a
                          href={project.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} video`}
                          className="relative mb-6 block aspect-[4/3] overflow-hidden bg-[var(--border)]"
                        >
                          <ProjectThumbnail project={project} width={1200} height={900} />
                          {/* 재생 버튼 */}
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black transition-transform group-hover:scale-110">
                              <svg viewBox="0 0 12 12" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden="true">
                                <path d="M2.5 1.5 L10.5 6 L2.5 10.5 Z" />
                              </svg>
                            </span>
                          </span>
                        </a>
                      ) : (
                        <div className="relative mb-6 aspect-[4/3] overflow-hidden bg-[var(--border)]">
                          <ProjectThumbnail project={project} width={1200} height={900} />
                        </div>
                      )}
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h2 className="text-lg font-medium leading-snug">
                            {project.title}
                          </h2>
                          {project.funder && (
                            <p className="mt-2 text-sm text-[var(--muted)]">
                              {project.funder}
                            </p>
                          )}
                          {project.keywords && (
                            <p className="mt-3 font-mono text-xs text-[var(--muted)]">
                              {project.keywords.join(" · ")}
                            </p>
                          )}
                          {project.videoUrl && (
                            <a
                              href={project.videoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-block text-sm font-semibold text-[var(--muted)] underline underline-offset-4 transition-colors hover:text-[var(--foreground)]"
                            >
                              Video <ArrowUpRight />
                            </a>
                          )}
                        </div>
                        <span className="font-mono text-xs text-[var(--muted)] shrink-0">
                          {project.startDate?.slice(0, 4)}
                          {project.status === "Ongoing" && " –"}
                        </span>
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
