import type { ReactNode } from "react";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Vinyl collection",
  description:
    "Ethan Wells’ record collection, with album artwork, track lists, and a search by artist or title.",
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
