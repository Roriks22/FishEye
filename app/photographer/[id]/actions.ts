"use server";

import type { MediaSortBy } from "@/features/media/types";
import { getMediaByPhotographerId } from "@/infrastructure/database/media";
import { addLikeToMedia } from "@/infrastructure/database/likes";
import { revalidatePath } from "next/cache";

function validateIds(mediaId: number, photographerId: number) {
  if (
    !Number.isSafeInteger(mediaId) ||
    mediaId <= 0 ||
    !Number.isSafeInteger(photographerId) ||
    photographerId <= 0
  ) {
    throw new Error(
      "Les identifiants du média et du photographe sont invalides.",
    );
  }
}

function validateSortBy(sortBy: MediaSortBy) {
  if (sortBy !== "likes" && sortBy !== "date" && sortBy !== "title") {
    throw new Error("Le critère de tri des médias est invalide.");
  }
}

export async function getSortedMedia(
  photographerId: number,
  sortBy: MediaSortBy,
) {
  if (!Number.isSafeInteger(photographerId) || photographerId <= 0) {
    throw new Error("L’identifiant du photographe est invalide.");
  }
  validateSortBy(sortBy);

  return getMediaByPhotographerId(photographerId, sortBy);
}

export async function likeMedia(
  mediaId: number,
  photographerId: number,
  sortBy: MediaSortBy,
) {
  validateIds(mediaId, photographerId);
  validateSortBy(sortBy);

  await addLikeToMedia(mediaId, photographerId);

  revalidatePath(`/photographer/${photographerId}`);
  return getMediaByPhotographerId(photographerId, sortBy);
}
