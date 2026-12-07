/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import ExifStrip from "./ExifStrip";
import type { ExifData, Photo } from "@/types";
import Icon from "@/components/Icon";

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
    // Same-origin metadata for published gallery keys avoids CDN CORS restrictions.
    const controller = new AbortController();
    async function readExif() {
      try {
        const response = await fetch(
          `/api/photography?mode=metadata&key=${encodeURIComponent(photo.key)}`,
          { signal: controller.signal },
        );
        if (!response.ok) return;
        const metadata: ExifData = await response.json();
        if (!controller.signal.aborted) setExif(metadata);
      } catch {
        /* Metadata is optional; photographs can still be viewed. */
      }
    }
    void readExif();
    return () => controller.abort();
  }, [photo.key]);

  const album = photo.album.replace(/[-_]/g, " ");
  return (
    <Modal
      open
      onClose={onClose}
      sx={{
        display: "grid",
        placeItems: "center",
        bgcolor: "rgba(18, 22, 17, .96)",
      }}
    >
      <Box
        className="lightbox-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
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
            Close <Icon name="close" />
          </button>
        </div>
        <div className="lightbox-image">
          {imageState === "loading" && (
            <span className="lightbox-message" role="status">
              Loading photo…
            </span>
          )}
          {imageState === "error" && (
            <p className="lightbox-message" role="status">
              This photo couldn’t load. Try another photo.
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
            <Icon name="arrow-left" /> <span>Previous</span>
          </button>
          <span className="lightbox-hint">
            Arrow keys to browse · Esc to close
          </span>
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            aria-label="Next photograph"
          >
            <span>Next</span> <Icon name="arrow-right" />
          </button>
        </div>
        {exif && <ExifStrip exif={exif} />}
      </Box>
    </Modal>
  );
}
