"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function PhotoNav() {
  const pathname = usePathname();
  return (
    <nav className="collection-tabs" aria-label="Photography views">
      <Link
        href="/photography"
        className={pathname === "/photography" ? "active" : ""}
        aria-current={pathname === "/photography" ? "page" : undefined}
      >
        The albums
      </Link>
      <Link
        href="/photography/all"
        className={pathname === "/photography/all" ? "active" : ""}
        aria-current={pathname === "/photography/all" ? "page" : undefined}
      >
        All photographs
      </Link>
      <span className="tab-divider" aria-hidden="true" />
      <span
        className="eyebrow"
        style={{ fontSize: 8, whiteSpace: "nowrap", color: "var(--muted)" }}
      >
        A PERSONAL PHOTO JOURNAL
      </span>
    </nav>
  );
}
