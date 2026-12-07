import AlbumCard from "@/components/photography/AlbumCard";
import PhotoNav from "@/components/photography/PhotoNav";
import { getAlbums } from "@/lib/photography";

export default async function PhotographyPage() {
  const albums = await getAlbums();
  const photoCount = albums.reduce((sum, album) => sum + album.photoCount, 0);
  return (
    <>
      <header className="collection-heading">
        <div>
          <p className="eyebrow">02 / PHOTOGRAPHY</p>
          <h1>
            Life, in
            <br />
            <em>still frames.</em>
          </h1>
          <p className="body-copy">
            Places I’ve been. People I love. The little things that make me stop
            and look.
          </p>
        </div>
        <div className="collection-aside">
          <span className="big-number">
            {String(photoCount).padStart(2, "0")}
          </span>
          <span className="eyebrow">MOMENTS & COUNTING</span>
        </div>
      </header>
      <PhotoNav />
      {albums.length === 0 ? (
        <div className="empty-state">
          <p className="eyebrow">THE PHOTO JOURNAL</p>
          <h2>More moments to come.</h2>
          <p>The first album hasn’t made it here yet. Check back soon.</p>
        </div>
      ) : (
        <div
          className={`album-grid ${albums.length === 1 ? "single-album" : ""}`}
        >
          {albums.map((album, index) => (
            <AlbumCard key={album.slug} album={album} index={index} />
          ))}
        </div>
      )}
    </>
  );
}
