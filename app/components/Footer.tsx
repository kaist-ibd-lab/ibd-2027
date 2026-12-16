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
          {/* 모바일: | 로 구분해 한 줄로 이어서, PC: 줄마다 */}
          <p className="md:col-span-1">
            <span className="md:block">Information Based Design Lab, GSCT Kaist</span>
            <span className="md:hidden"> | </span>
            <span className="md:block">{address}</span>
            <span className="md:hidden"> | </span>
            <span className="md:block">Copyright 2026 ibd Lab. All rights reserved.</span>
          </p>

          {/* 모바일: | 로 구분해 한 줄로 이어서, PC: 줄마다 */}
          <address className="not-italic">
            <span className="md:block">Contact</span>
            <span className="md:hidden"> | </span>
            <a
              href={`mailto:${s.contactEmail}`}
              className="text-[var(--foreground)] transition-colors hover md:block"
            >
              If you are interested in our lab, please do not hesitate to contact us.
            </a>
            <span className="md:hidden"> | </span>
            <span className="md:block">{s.contactEmail}</span>
          </address>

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
