/* eslint-disable @next/next/no-img-element */
"use client";

import type { Photo } from "@/types";
import Icon from "@/components/Icon";
import type { MouseEventHandler } from "react";

export default function MasonryItem({
  photo,
  onClick,
  index,
  fullSize = false,
}: {
  photo: Photo;
  onClick: MouseEventHandler<HTMLButtonElement>;
  index: number;
  fullSize?: boolean;
}) {
  const album = photo.album.replace(/[-_]/g, " ");
  return (
    <button
      type="button"
      className="photo-button"
      onClick={onClick}
      aria-label={`Open photograph ${index + 1} from ${album}`}
    >
      <img
        src={fullSize ? photo.webUrl : photo.thumbnailUrl}
        alt={`Photograph ${index + 1} from ${album}`}
        loading="lazy"
      />
      <span className="photo-open" aria-hidden="true">
        <Icon name="expand" />
      </span>
    </button>
  );
}
