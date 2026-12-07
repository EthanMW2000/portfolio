import assert from "node:assert/strict";
import test from "node:test";
import { isPhotographyWebKey } from "../lib/photo-key.ts";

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
