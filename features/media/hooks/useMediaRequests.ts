"use client";

import { useCallback, useState } from "react";
import {
  getSortedMedia,
  likeMedia,
} from "@/app/photographer/[id]/actions";
import type { Media, MediaSortBy } from "../types";

type UseMediaRequestsProps = {
  initialMedia: Media[];
  photographerId: number;
};

export default function useMediaRequests({
  initialMedia,
  photographerId,
}: UseMediaRequestsProps) {
  const [media, setMedia] = useState(initialMedia);
  const [sortBy, setSortBy] = useState<MediaSortBy>("likes");
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSortChange = useCallback(
    async (nextSortBy: MediaSortBy) => {
      setIsPending(true);
      setError(null);

      try {
        const sortedMedia = await getSortedMedia(photographerId, nextSortBy);
        setMedia(sortedMedia);
        setSortBy(nextSortBy);
      } catch (requestError) {
        console.error("Erreur lors du tri des médias :", requestError);
        setError("Impossible de trier les médias. Veuillez réessayer.");
      } finally {
        setIsPending(false);
      }
    },
    [photographerId],
  );

  const handleLike = useCallback(
    async (mediaId: number) => {
      setIsPending(true);
      setError(null);

      try {
        setMedia(await likeMedia(mediaId, photographerId, sortBy));
      } catch (requestError) {
        console.error("Erreur lors de l’ajout du like :", requestError);
        setError("Impossible d’ajouter le like. Veuillez réessayer.");
      } finally {
        setIsPending(false);
      }
    },
    [photographerId, sortBy],
  );

  return {
    media,
    sortBy,
    error,
    isPending,
    handleSortChange,
    handleLike,
  };
}
