/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useCallback, useRef } from "react";
import Box from "@mui/material/Box";
import MasonryItem from "./MasonryItem";
import Lightbox from "./Lightbox";
import type { Photo } from "@/types";

interface MasonryGridProps {
  photos: Photo[];
}

export default function MasonryGrid({ photos }: MasonryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  const handleOpen = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
    requestAnimationFrame(() =>
      trigger.current?.focus({ preventScroll: true }),
    );
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + photos.length) % photos.length : null,
    );
  }, [photos.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % photos.length : null,
    );
  }, [photos.length]);

  if (photos.length === 0) {
    return (
      <div className="empty-state">
        <h2>More moments to come.</h2>
        <p>No photographs in this collection yet.</p>
      </div>
    );
  }

  return (
    <>
      <Box
        sx={{
          columnCount: { xs: 2, md: 3 },
          columnGap: { xs: 1.5, sm: 2.5 },
          "& > *": {
            breakInside: "avoid",
            mb: { xs: 1.5, sm: 2.5 },
          },
        }}
      >
        {photos.map((photo, index) => (
          <MasonryItem
            key={photo.key}
            photo={photo}
            index={index}
            onClick={(event) => {
              trigger.current = event.currentTarget;
              handleOpen(index);
            }}
          />
        ))}
      </Box>

      {selectedIndex !== null && (
        <Lightbox
          photo={photos[selectedIndex]}
          index={selectedIndex}
          total={photos.length}
          onClose={handleClose}
          onPrev={handlePrev}
          onNext={handleNext}
          hasPrev={photos.length > 1}
          hasNext={photos.length > 1}
        />
      )}
    </>
  );
}
