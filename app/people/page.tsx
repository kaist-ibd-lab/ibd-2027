import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "../components/FadeIn";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { peopleQuery } from "@/sanity/lib/queries";
import type { Person } from "@/sanity/lib/types";

const GROUPS: { title: string; roles: string[]; alumni?: boolean }[] = [
  { title: "Professor", roles: ["Professor"] },
  { title: "Post-Doc", roles: ["Post-Doc"] },
  { title: "PhD Students", roles: ["PhD Student"] },
  { title: "MS Students", roles: ["MS Student"] },
  { title: "PhD Alumni", roles: ["PhD Alumni"], alumni: true },
  { title: "MS Alumni", roles: ["MS Alumni"], alumni: true },
];

function PersonCard({ person, alumni }: { person: Person; alumni?: boolean }) {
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
      <h3 className="text-base font-normal">{person.name}</h3>
      {person.nameKo && <p className="text-sm text-[var(--muted)]">{person.nameKo}</p>}
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
        {alumni ? person.currentPosition : person.background}
      </p>
      {!alumni && person.interests && (
        <p className="mt-2 font-mono text-xs text-[var(--muted)]">{person.interests.join(" · ")}</p>
      )}
    </>
  );
}

export default async function PeoplePage() {
  const people = await sanityFetch<Person[]>(peopleQuery, []);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <Header />

      <main className="pt-24">
        <section className="mx-auto max-w-6xl px-6 py-24 md:px-8">
          <FadeIn>
            <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-4">
              People
            </p>
            <h1 className="max-w-3xl text-3xl font-normal leading-tight tracking-tight md:text-4xl">
              A multidisciplinary team of designers, researchers, and technologists.
            </h1>
          </FadeIn>
        </section>

        {GROUPS.map((group) => {
          const members = people.filter((p) => p.roles?.some((r) => group.roles.includes(r)));
          if (members.length === 0) return null;
          return (
            <section key={group.title} className="border-t border-[var(--border)]">
              <div className="mx-auto max-w-6xl px-6 py-24 md:px-8">
                <FadeIn>
                  <p className="font-mono text-xs tracking-wide uppercase text-[var(--muted)] mb-12">
                    {group.title} <span className="ml-2">{members.length}</span>
                  </p>
                </FadeIn>
                <FadeInStagger className="grid gap-x-8 gap-y-14 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {members.map((person) => (
                    <FadeInStaggerItem key={person._id}>
                      <PersonCard person={person} alumni={group.alumni} />
                    </FadeInStaggerItem>
                  ))}
                </FadeInStagger>
              </div>
            </section>
          );
        })}
      </main>

      <Footer />
    </div>
  );
}
