import type { Prisma } from "../../generated/prisma/client";
import type { MediaSortBy } from "@/features/media/types";
import prisma from "./client";

function getMediaOrderBy(
  sortBy: MediaSortBy,
): Prisma.MediaOrderByWithRelationInput[] {
  switch (sortBy) {
    case "likes":
      return [{ likes: "desc" }, { id: "asc" }];
    case "date":
      return [{ date: "desc" }, { id: "asc" }];
    case "title":
      return [{ title: "asc" }, { id: "asc" }];
  }
}

export async function getMediaByPhotographerId(
  id: number,
  sortBy: MediaSortBy = "likes",
) {
  return prisma.media.findMany({
    where: { photographerId: id },
    orderBy: getMediaOrderBy(sortBy),
    select: {
      id: true,
      title: true,
      image: true,
      video: true,
      likes: true,
      date: true,
    },
  });
}
