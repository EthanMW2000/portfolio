"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Overview", number: "01" },
  { href: "/photography", label: "Photography", number: "02" },
  { href: "/vinyl", label: "Vinyl", number: "03" },
];

export default function SiteNav() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="site-nav content-width">
        <Link href="/" className="wordmark" aria-label="Ethan Wells home">
          ew<span>.</span>
        </Link>
        <nav aria-label="Main navigation">
          {links.map(({ href, label, number }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={active ? "active" : ""}
                aria-current={active ? "page" : undefined}
              >
                <span className="nav-number">{number}</span>
                {label}
              </Link>
            );
          })}
        </nav>
        <a href="mailto:ethanmw2000@gmail.com" className="nav-contact">
          Say hello <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
