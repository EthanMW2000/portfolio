import { NextRequest, NextResponse } from "next/server";
import { parseExif } from "@/lib/s3";
import { requireSession } from "@/lib/auth";
import { isPhotographyWebKey } from "@/lib/photo-key";

export async function GET(request: NextRequest) {
  const sessionOrResponse = await requireSession(request);
  if (sessionOrResponse instanceof NextResponse) return sessionOrResponse;
  const key = request.nextUrl.searchParams.get("key");

  if (!key || !isPhotographyWebKey(key, process.env.S3_WEB_PREFIX)) {
    return NextResponse.json(
      { error: "Invalid photography key" },
      { status: 400 },
    );
  }

  try {
    const exif = await parseExif(key);
    return NextResponse.json(exif, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to parse EXIF" },
      { status: 500 },
    );
  }
}
