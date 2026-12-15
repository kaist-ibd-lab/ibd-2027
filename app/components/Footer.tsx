import Link from "next/link";
import { getSiteSettings } from "@/sanity/lib/settings";
import { ArrowUpRight } from "./ArrowUpRight";

export async function Footer({ className = "mt-40" }: { className?: string }) {
  const s = await getSiteSettings();
  const address = s.address.replace(/\s*\n\s*/g, " ");

  return (
    <footer className="snap-end">
      <div className={`text-xs font-semibold p-6 md:text-sm ${className}`}>
        <div className="grid md:grid-cols-3 md:gap-x-12">
          <div className="md:col-span-1">
            <p>Information Based Design Lab, GSCT Kaist</p>
            <p>{address}</p>
            <p>Copyright 2026 ibd Lab. All rights reserved.</p>
          </div>

          <div>
            <p>Contact</p>
            <address className="not-italic">
              <a
                href={`mailto:${s.contactEmail}`}
                className="block text-[var(--foreground)] transition-colors hover"
              >
                If you are interested in our lab, please do not hesitate to
                contact us.
              </a>
              <p>{s.contactEmail}</p>
            </address>
          </div>

          <div className="flex flex-wrap gap-x-4 md:flex-col md:gap-x-0">
            {s.socialLinks.map((l) => (
              <Link
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-60"
              >
                {l.label} <ArrowUpRight />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
