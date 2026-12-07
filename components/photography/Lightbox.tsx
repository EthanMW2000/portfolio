/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import ExifStrip from "./ExifStrip";
import type { ExifData, Photo } from "@/types";

interface Props {
  photo: Photo;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export default function Lightbox({
  photo,
  index,
  total,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: Props) {
  const [exif, setExif] = useState<ExifData | null>(null);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [failedKey, setFailedKey] = useState<string | null>(null);
  const imageState =
    failedKey === photo.key
      ? "error"
      : loadedKey === photo.key
        ? "loaded"
        : "loading";
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft" && hasPrev) {
        e.preventDefault();
        onPrev();
      }
      if (e.key === "ArrowRight" && hasNext) {
        e.preventDefault();
        onNext();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hasPrev, hasNext, onPrev, onNext]);

  useEffect(() => {
    setExif(null);
    // Read metadata in the browser, never proxy a visitor-supplied URL on the server.
    const controller = new AbortController();
    async function readExif() {
      try {
        const [{ default: exifr }, response] = await Promise.all([
          import("exifr"),
          fetch(photo.webUrl, { signal: controller.signal }),
        ]);
        if (!response.ok) return;
        const raw = await exifr.parse(await response.blob());
        if (!raw || controller.signal.aborted) return;
        const exposure = raw.ExposureTime;
        setExif({
          camera: raw.Model ?? raw.Make ?? null,
          focalLength: raw.FocalLength ? `${raw.FocalLength}mm` : null,
          aperture: raw.FNumber ? `f/${raw.FNumber}` : null,
          shutterSpeed: exposure
            ? exposure >= 1
              ? `${exposure}s`
              : `1/${Math.round(1 / exposure)}s`
            : null,
          iso: raw.ISO ?? null,
          dateTaken: raw.DateTimeOriginal?.toISOString() ?? null,
        });
      } catch {
        /* Metadata is optional; cross-origin images can still be viewed. */
      }
    }
    void readExif();
    return () => controller.abort();
  }, [photo.webUrl]);

  const album = photo.album.replace(/[-_]/g, " ");
  return (
    <Modal
      open
      onClose={onClose}
      aria-labelledby="lightbox-title"
      sx={{
        display: "grid",
        placeItems: "center",
        bgcolor: "rgba(18, 22, 17, .96)",
      }}
    >
      <Box
        className="lightbox-content"
        tabIndex={-1}
        sx={{
          outline: 0,
          width: "100%",
          height: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 2, md: 4 },
        }}
      >
        <div className="lightbox-top">
          <span id="lightbox-title">
            {album}{" "}
            <span className="lightbox-count">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </span>
          <button type="button" onClick={onClose} aria-label="Close photograph">
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="lightbox-image">
          {imageState === "loading" && (
            <span className="lightbox-message" role="status">
              Loading the moment…
            </span>
          )}
          {imageState === "error" && (
            <p className="lightbox-message" role="status">
              This photograph couldn’t load. Try the next frame.
            </p>
          )}
          <img
            key={photo.key}
            src={photo.webUrl}
            alt={`Photograph ${index + 1} from ${album}`}
            onLoad={() => {
              setFailedKey(null);
              setLoadedKey(photo.key);
            }}
            onError={() => setFailedKey(photo.key)}
            style={{ opacity: imageState === "loaded" ? 1 : 0 }}
          />
        </div>
        <div className="lightbox-bottom">
          <button
            type="button"
            onClick={onPrev}
            disabled={!hasPrev}
            aria-label="Previous photograph"
          >
            ← <span>Previous</span>
          </button>
          <span className="lightbox-hint">A MOMENT, WORTH KEEPING.</span>
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            aria-label="Next photograph"
          >
            <span>Next</span> →
          </button>
        </div>
        {exif && <ExifStrip exif={exif} />}
      </Box>
    </Modal>
  );
}
