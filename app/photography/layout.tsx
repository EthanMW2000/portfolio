import type { ReactNode } from "react";
import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Photography",
  description:
    "Photos by Ethan Wells, organized by album with full-size images and camera settings.",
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
