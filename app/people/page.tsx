import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { getSiteSettings } from "@/sanity/lib/settings";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "../components/FadeIn";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { peopleQuery } from "@/sanity/lib/queries";
import type { Person } from "@/sanity/lib/types";
import { PortableText } from "next-sanity";
import { ArrowUpRight } from "../components/ArrowUpRight";

const GROUPS: { title: string; roles: string[]; alumni?: boolean }[] = [
  { title: "Professor", roles: ["Professor"] },
  { title: "Post-Doc", roles: ["Post-Doc"] },
  { title: "PhD Students", roles: ["PhD Student"] },
  { title: "MS Students", roles: ["MS Student"] },
  { title: "PhD Alumni", roles: ["PhD Alumni"], alumni: true },
  { title: "MS Alumni", roles: ["MS Alumni"], alumni: true },
];

function PersonCard({
  person,
  alumni,
  hideInterests,
  hideCv,
}: {
  person: Person;
  alumni?: boolean;
  hideInterests?: boolean;
  hideCv?: boolean;
}) {
  return (
    <>
      <div className="aspect-[3/4] bg-[var(--border)] mb-4 overflow-hidden">
        {person.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={urlFor(person.photo).width(600).height(800).fit("crop").auto("format").url()}
            alt={person.name}
            className="h-full w-full object-cover"
          />
        )}
      </div>
      <h3 className="text-base font-medium">
        {!hideCv && person.cv ? (
          // 링크가 있는 사람은 이름 옆 ↗ 로 클릭 가능함을 표시
          <a
            href={person.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity hover:opacity-60"
          >
            {person.name}
            <ArrowUpRight className="ml-1 text-[var(--muted)]" />
          </a>
        ) : (
          person.name
        )}
      </h3>
      {person.nameKo && <p className="text-sm text-[var(--muted)]">{person.nameKo}</p>}
      <p className="mt-2 text-sm leading-snug text-[var(--muted)]">
        {alumni ? person.currentPosition || person.background : person.background}
      </p>
      {!alumni && !hideInterests && person.interests && (
        <ul className="mt-3 flex flex-wrap gap-1">
          {person.interests.map((k) => (
            <li
              key={k}
              className="border border-[var(--foreground)]/20 px-1.5 py-0.5 text-[11px] leading-tight text-[var(--muted)]"
            >
              {k}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default async function PeoplePage() {
  const settings = await getSiteSettings();
  const people = await sanityFetch<Person[]>(peopleQuery, []);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-6xl px-6 pt-8 pb-8 md:px-8 md:pt-24">
          <FadeIn>
            <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-4">
              People
            </p>
            <h1 className="max-w-3xl text-2xl md:text-3xl font-medium tracking-tight whitespace-pre-line">
              {settings.peopleIntro}
            </h1>
          </FadeIn>
        </section>

        {GROUPS.map((group) => {
          const members = people.filter((p) => p.roles?.some((r) => group.roles.includes(r)));
          if (members.length === 0) return null;
          return (
            <section key={group.title} className="border-t border-[var(--border)]">
              <div className="mx-auto max-w-6xl px-6 pt-12 pb-24 md:px-8">
                <FadeIn>
                  <h2 className="text-2xl md:text-3xl font-medium tracking-tight mb-12">
                    {group.title}
                  </h2>
                </FadeIn>
                {group.title === "Professor" ? (
                  members.map((person) => (
                    <div key={person._id} className="grid gap-8 md:grid-cols-3 lg:grid-cols-4 md:gap-x-8">
                      <FadeIn className="max-w-xs md:max-w-none">
                        <PersonCard person={person} hideInterests hideCv />
                      </FadeIn>
                      <FadeIn delay={0.1} className="md:col-span-2 lg:col-span-3">
                        {settings.professorBio && (
                          <div className="space-y-4 text-base leading-snug">
                            <PortableText value={settings.professorBio} />
                          </div>
                        )}
                        {(person.email || person.cv) && (
                          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold">
                            {person.email && (
                              <a href={`mailto:${person.email}`} className="underline underline-offset-4 transition-opacity hover:opacity-60">
                                {person.email}
                              </a>
                            )}
                            {person.cv && (
                              <a href={person.cv} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition-opacity hover:opacity-60">
                                Website <ArrowUpRight />
                              </a>
                            )}
                          </div>
                        )}
                      </FadeIn>
                    </div>
                  ))
                ) : (
                <FadeInStagger className="grid gap-x-8 gap-y-14 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {members.map((person) => (
                    <FadeInStaggerItem key={person._id}>
                      <PersonCard person={person} alumni={group.alumni} />
                    </FadeInStaggerItem>
                  ))}
                </FadeInStagger>
                )}
              </div>
            </section>
          );
        })}
      </main>

      <Footer />
    </div>
  );
}
