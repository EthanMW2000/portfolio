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
          <p className="eyebrow">PHOTOGRAPHY</p>
          <h1>All photos</h1>
          <p className="body-copy">
            Every photo in the collection, without the albums.
          </p>
        </div>
        <div className="collection-aside">
          <span className="big-number">
            {String(photos.length).padStart(2, "0")}
          </span>
          <span className="eyebrow">PHOTOS</span>
        </div>
      </header>
      <PhotoNav />
      <MasonryGrid photos={photos} />
    </>
  );
}
