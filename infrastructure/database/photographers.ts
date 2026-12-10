import type { Photographer } from "../../generated/prisma/client";
import prisma from "./client";

export async function getPhotographers() {
  return prisma.$queryRaw<Photographer[]>`
    SELECT id, name, city, country, tagline, price, portrait
    FROM "Photographer"
    ORDER BY CASE name
      WHEN 'Mimi Keel' THEN 0
      WHEN 'Ellie-Rose Wilkens' THEN 1
      WHEN 'Tracy Galindo' THEN 2
      WHEN 'Nabeel Bradford' THEN 3
      WHEN 'Rhode Dubois' THEN 4
      WHEN 'Marcel Nikolic' THEN 5
      ELSE 6
    END, name ASC
  `;
}

export async function getPhotographerById(id: number) {
  return prisma.photographer.findUnique({
    where: { id },
  });
}
