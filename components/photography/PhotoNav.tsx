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
        Albums
      </Link>
      <Link
        href="/photography/all"
        className={pathname === "/photography/all" ? "active" : ""}
        aria-current={pathname === "/photography/all" ? "page" : undefined}
      >
        All photographs
      </Link>
    </nav>
  );
}
