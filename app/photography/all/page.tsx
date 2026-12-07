import type { Metadata } from "next";
import MasonryGrid from "@/components/photography/MasonryGrid";
import PhotoNav from "@/components/photography/PhotoNav";
import { getAllPhotos } from "@/lib/photography";

export const metadata: Metadata = { title: "All photographs" };

export default async function AllPhotosPage() {
  const photos = await getAllPhotos();
  return (
    <>
      <header className="collection-heading">
        <div>
          <p className="eyebrow">02 / THE PHOTO JOURNAL</p>
          <h1>
            The whole
            <br />
            <em>picture.</em>
          </h1>
          <p className="body-copy">
            Every photograph, all in one place. Pick a frame and stay a while.
          </p>
        </div>
        <div className="collection-aside">
          <span className="big-number">
            {String(photos.length).padStart(2, "0")}
          </span>
          <span className="eyebrow">INDIVIDUAL MOMENTS</span>
        </div>
      </header>
      <PhotoNav />
      <MasonryGrid photos={photos} />
    </>
  );
}
