import { NextRequest, NextResponse } from "next/server";
import {
  getAlbums,
  getAlbumPhotos,
  getAllPhotos,
  getPhotoExif,
} from "@/lib/photography";
import { webKeyForThumbnail } from "@/lib/photo-key";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const mode = searchParams.get("mode") ?? "albums";
  const albumParam = searchParams.get("album");

  try {
    if (mode === "metadata") {
      const key = searchParams.get("key") ?? "";
      if (
        !webKeyForThumbnail(
          key,
          process.env.S3_THUMBNAIL_PREFIX,
          process.env.S3_WEB_PREFIX,
        )
      ) {
        return NextResponse.json(
          { error: "Invalid photography key" },
          { status: 400 },
        );
      }
      const exif = await getPhotoExif(key);
      return exif
        ? NextResponse.json(exif)
        : NextResponse.json(null, { status: 404 });
    }
    if (mode === "albums") {
      return NextResponse.json({ albums: await getAlbums() });
    }
    if (mode === "album" && albumParam) {
      return NextResponse.json({
        photos: await getAlbumPhotos(albumParam),
        album: albumParam,
      });
    }
    if (mode === "flat") {
      return NextResponse.json({ photos: await getAllPhotos() });
    }

    return NextResponse.json({ error: "Invalid mode" }, { status: 400 });
  } catch (err) {
    console.error("Photography API error:", err);
    return NextResponse.json(
      { error: "Failed to fetch photography data" },
      { status: 500 },
    );
  }
}
