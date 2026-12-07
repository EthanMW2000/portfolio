import type { ReactNode } from "react";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "The listening room",
  description:
    "An ongoing collection of records. Browse Ethan Wells’ vinyl shelves, one album at a time.",
};

export default function VinylLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="collection-main content-width"
      >
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
