/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Icon from "@/components/Icon";
import type { Album } from "@/types";

export default function AlbumCard({
  album,
  index = 0,
}: {
  album: Album;
  index?: number;
}) {
  return (
    <Link
      className="album-link"
      href={`/photography/${encodeURIComponent(album.slug)}`}
    >
      <div className="album-image">
        {album.coverPhoto && (
          <img
            src={album.coverPhoto.webUrl}
            alt={`From the ${album.name} album`}
            loading="lazy"
          />
        )}
        <span className="album-index">
          ALBUM {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="album-caption">
        <div>
          <h2>{album.name}</h2>
          <p>
            {album.photoCount}{" "}
            {album.photoCount === 1 ? "photograph" : "photographs"} · View the
            collection
          </p>
        </div>
        <span className="round-arrow" aria-hidden="true">
          <Icon name="arrow-right" />
        </span>
      </div>
    </Link>
  );
}
