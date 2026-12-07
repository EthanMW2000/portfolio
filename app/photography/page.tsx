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
          <p className="eyebrow">PHOTOGRAPHY</p>
          <h1>My photos</h1>
          <p className="body-copy">
            Photos I’ve taken, organized by album. Open a photo to see it full
            size and check the camera settings.
          </p>
        </div>
        <div className="collection-aside">
          <span className="big-number">
            {String(photoCount).padStart(2, "0")}
          </span>
          <span className="eyebrow">PHOTOS</span>
        </div>
      </header>
      <PhotoNav />
      {albums.length === 0 ? (
        <div className="empty-state">
          <h2>No albums yet</h2>
          <p>I haven’t added any photos here yet.</p>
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
