"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";

const links = [
  { href: "/", label: "Home" },
  { href: "/photography", label: "Photography" },
  { href: "/vinyl", label: "Vinyl" },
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
          Ethan Wells
        </Link>
        <nav aria-label="Main navigation">
          {links.map(({ href, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={active ? "active" : ""}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <a href="mailto:ethanmw2000@gmail.com" className="nav-contact">
          Say hello <Icon name="mail" />
        </a>
      </div>
    </header>
  );
}
