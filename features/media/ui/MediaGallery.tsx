"use client";

import { useCallback, useState } from "react";
import useMediaRequests from "../hooks/useMediaRequests";
import type { Media } from "../types";
import MediaGrid from "./MediaGrid";
import MediaLightbox from "./MediaLightbox";
import MediaSort from "./MediaSort";
import styles from "./MediaGallery.module.scss";
import RequestError from "@/features/shared/ui/RequestError";

type MediaGalleryProps = {
  media: Media[];
  photographerId: number;
};

export default function MediaGallery({
  media,
  photographerId,
}: MediaGalleryProps) {
  const {
    media: sortedMedia,
    sortBy,
    error,
    isPending,
    handleSortChange,
    handleLike,
  } = useMediaRequests({ initialMedia: media, photographerId });
  const [selectedMediaIndex, setSelectedMediaIndex] = useState<number | null>(
    null,
  );

  const selectedMedia =
    selectedMediaIndex !== null ? sortedMedia[selectedMediaIndex] : null;

  const closeLightbox = useCallback(() => {
    setSelectedMediaIndex(null);
  }, []);

  const showPreviousMedia = useCallback(() => {
    setSelectedMediaIndex((current) =>
      current === null
        ? null
        : (current - 1 + sortedMedia.length) % sortedMedia.length,
    );
  }, [sortedMedia.length]);

  const showNextMedia = useCallback(() => {
    setSelectedMediaIndex((current) =>
      current === null ? null : (current + 1) % sortedMedia.length,
    );
  }, [sortedMedia.length]);

  return (
    <section className={styles.gallery} aria-label="Galerie de médias">
      <MediaSort
        sortBy={sortBy}
        onSortChange={handleSortChange}
        isPending={isPending}
      />
      {error && <RequestError message={error} />}
      <MediaGrid
        media={sortedMedia}
        onSelect={setSelectedMediaIndex}
        onLike={handleLike}
      />
      {selectedMedia && (
        <MediaLightbox
          media={selectedMedia}
          onClose={closeLightbox}
          onPrevious={showPreviousMedia}
          onNext={showNextMedia}
        />
      )}
    </section>
  );
}
