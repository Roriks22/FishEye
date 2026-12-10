import database from "./client";

export async function addLikeToMedia(id: number, photographerId: number) {
  const result = await database.media.updateMany({
    where: { id, photographerId },
    data: {
      likes: {
        increment: 1,
      },
    },
  });

  if (result.count !== 1) {
    throw new Error("Le média demandé n’existe pas pour ce photographe.");
  }
}
