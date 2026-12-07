import assert from "node:assert/strict";
import test from "node:test";
import { isPhotographyWebKey, webKeyForThumbnail } from "../lib/photo-key.ts";

test("only generated images under the configured web prefix are allowed", () => {
  assert.equal(
    isPhotographyWebKey("web/table-rock-23/TRL23-05.webp", "web/"),
    true,
  );
  assert.equal(
    isPhotographyWebKey("gallery/web/an-album/a photo.jpg", "gallery/web"),
    true,
  );
  assert.equal(isPhotographyWebKey("web/an-album/photo.png", undefined), false);
  assert.equal(isPhotographyWebKey("web/an-album/photo.png", ""), false);
});

test("public metadata maps only published-thumbnail key shapes to generated images", () => {
  assert.equal(
    webKeyForThumbnail(
      "thumbnails/table-rock-23/TRL23-05.webp",
      "thumbnails/",
      "web/",
    ),
    "web/table-rock-23/TRL23-05.webp",
  );
  for (const key of [
    "https://localhost/photo.webp",
    "web/album/photo.webp",
    "thumbnails/../secret/photo.webp",
    "thumbnails/album/%2fsecret.webp",
    "thumbnails/album/photo.webp?x=1",
  ]) {
    assert.equal(webKeyForThumbnail(key, "thumbnails/", "web/"), null, key);
  }
  assert.equal(
    webKeyForThumbnail("thumbnails/a/image.webp", undefined, "web/"),
    null,
  );
});

test("URLs, private resources, and alternate schemes are rejected", () => {
  for (const key of [
    "http://169.254.169.254/latest/meta-data/",
    "http://127.0.0.1/admin",
    "https://example.com/image.webp",
    "file:///etc/passwd",
    "//localhost/image.webp",
    "originals/album/photo.jpg",
    "web-other/album/photo.webp",
    "web/album/secrets.json",
  ]) {
    assert.equal(isPhotographyWebKey(key, "web/"), false, key);
  }
});

test("traversal, encoded separators, query strings, and control characters are rejected", () => {
  for (const key of [
    "web/../private/image.webp",
    "web/album/../../image.webp",
    "web/./image.webp",
    "web//image.webp",
    "web/album/%2e%2e/image.webp",
    "web/album/%252e%252e/image.webp",
    "web/album/image.webp?url=http://localhost",
    "web/album/image.webp#fragment",
    "web/album\\image.webp",
    "web/album/\u0000image.webp",
    "web/album/\nimage.webp",
    "web/photo.webp",
    "",
  ]) {
    assert.equal(isPhotographyWebKey(key, "web/"), false, JSON.stringify(key));
  }
});
