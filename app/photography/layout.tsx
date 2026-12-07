import type { ReactNode } from "react";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Photography",
  description:
    "Life in still frames. A collection of photographs by Ethan Wells.",
};

export default function PhotographyLayout({
  children,
}: {
  children: ReactNode;
}) {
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
