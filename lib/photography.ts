import { listFolder, listAlbumFolders, buildPhoto, parseExif } from "@/lib/s3";
import type { Album, Photo } from "@/types";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { webKeyForThumbnail } from "@/lib/photo-key";

const thumbnailPrefix = process.env.S3_THUMBNAIL_PREFIX!;

// Public camera settings are only available for images actually published in the gallery.
// Keys are mapped to our own bucket; no visitor-supplied URL is ever fetched.
export const getPhotoExif = unstable_cache(
  async (key: string) => {
    const webKey = webKeyForThumbnail(
      key,
      thumbnailPrefix,
      process.env.S3_WEB_PREFIX,
    );
    if (!webKey) return null;
    const published = await listFolder(key);
    if (!published.includes(key)) return null;
    return parseExif(webKey);
  },
  ["published-photo-exif"],
  { revalidate: 86400 },
);

export const getAlbums = cache(async (): Promise<Album[]> => {
  const albumNames = await listAlbumFolders();

  const albums = await Promise.all(
    albumNames.map(async (name) => {
      const prefix = `${thumbnailPrefix}${name}/`;
      const keys = await listFolder(prefix);

      return {
        name: formatAlbumName(name),
        slug: name,
        coverPhoto: keys.length > 0 ? buildPhoto(keys[0]) : null,
        photoCount: keys.length,
      };
    }),
  );

  return albums.filter((a) => a.photoCount > 0);
});

export async function getAlbumPhotos(album: string): Promise<Photo[]> {
  const prefix = `${thumbnailPrefix}${album}/`;
  const keys = await listFolder(prefix);
  return keys.map(buildPhoto);
}

export async function getAllPhotos(): Promise<Photo[]> {
  const keys = await listFolder(thumbnailPrefix);
  return keys.map(buildPhoto);
}

function formatAlbumName(slug: string): string {
  return slug.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}
