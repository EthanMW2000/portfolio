import { notFound } from "next/navigation";
import Link from "next/link";
import Icon from "@/components/Icon";
import MasonryGrid from "@/components/photography/MasonryGrid";
import PhotoNav from "@/components/photography/PhotoNav";
import { getAlbumPhotos } from "@/lib/photography";

export default async function AlbumPage({
  params,
}: {
  params: Promise<{ album: string }>;
}) {
  const { album } = await params;
  const photos = await getAlbumPhotos(album);
  if (!photos.length) notFound();
  const name = album
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return (
    <>
      <Link className="back-link" href="/photography">
        <Icon name="arrow-left" /> Back to the albums
      </Link>
      <header className="collection-heading">
        <div>
          <p className="eyebrow">PHOTOGRAPHY / ALBUM</p>
          <h1>{name}</h1>
        </div>
        <div className="collection-aside">
          <span className="big-number">
            {String(photos.length).padStart(2, "0")}
          </span>
          <span className="eyebrow">PHOTOGRAPHS</span>
        </div>
      </header>
      <PhotoNav />
      <MasonryGrid photos={photos} />
    </>
  );
}
