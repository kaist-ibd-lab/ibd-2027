import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { getSiteSettings } from "@/sanity/lib/settings";
import { DefaultThumbnail } from "../components/DefaultThumbnail";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "../components/FadeIn";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { projectsQuery } from "@/sanity/lib/queries";
import type { Research } from "@/sanity/lib/types";

export default async function ProjectsPage() {
  const settings = await getSiteSettings();
  const projects = await sanityFetch<Research[]>(projectsQuery, []);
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
        <section className="mx-auto max-w-6xl px-6 pt-24 pb-8 md:px-8">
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
                      <div className="relative aspect-[4/3] bg-[var(--border)] mb-6 overflow-hidden">
                        {project.thumbnail ? (
                          <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={urlFor(project.thumbnail)
                                .width(1200)
                                .height(900)
                                .fit("crop")
                                .auto("format")
                                .url()}
                              alt={project.title}
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/30" />
                          </>
                        ) : (
                          <DefaultThumbnail className="h-full w-full" />
                        )}
                      </div>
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
