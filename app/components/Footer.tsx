import Link from "next/link";
import { getSiteSettings } from "@/sanity/lib/settings";

export async function Footer({ className = "mt-40" }: { className?: string }) {
  const s = await getSiteSettings();
  const address = s.address.replace(/\s*\n\s*/g, " ");

  return (
    <footer className="snap-end">
      <div className={`text-sm font-semibold p-6 ${className}`}>
        <div className="grid md:grid-cols-3">
          <div className="md:col-span-1">
            <p>{s.footerLabName}</p>
            <p>{address}</p>
            <p>{s.footerCopyright}</p>
          </div>

          <div>
            <p>Contact</p>
            <address className="not-italic">
              <a
                href={`mailto:${s.contactEmail}`}
                className="block text-[var(--foreground)] transition-colors hover"
              >
                {s.footerContactText}
              </a>
              <p>{s.contactEmail}</p>
            </address>
          </div>

          <div className="flex flex-col">
            {s.footerLinks
              .filter((l) => l.url && l.label)
              .map((l) => (
                <Link
                  key={l.url}
                  href={l.url!}
                  className=" transition-colors hover:text-[var(--foreground)]"
                >
                  {l.label}
                </Link>
              ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
