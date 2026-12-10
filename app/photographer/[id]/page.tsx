import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getPhotographerById } from "@/infrastructure/database/photographers";
import { getMediaByPhotographerId } from "@/infrastructure/database/media";
import MediaGallery from "@/features/media/ui/MediaGallery";
import PhotographerHeader from "@/features/photographers/ui/PhotographerHeader";
import PhotographerStats from "@/features/photographers/ui/PhotographerStats";
import RequestError from "@/features/shared/ui/RequestError";

type PhotographerPageProps = {
  params: Promise<{ id: string }>;
};

async function PhotographerContent({ id }: { id: number }) {
  let photographer;
  let media;

  try {
    // Récupération des informartions du photographe et ses médias en parallèle
    [photographer, media] = await Promise.all([
      getPhotographerById(id),
      getMediaByPhotographerId(id),
    ]);
  } catch (error) {
    console.error("Erreur lors de la récupération du photographe :", error);

    return (
      <main>
        <h1>FishEye</h1>
        <RequestError message="Impossible de récupérer les informations du photographe." />
      </main>
    );
  }

  //  Vérifier si le photographe existe
  if (!photographer) {
    notFound();
  }

  return (
    <main className="pageContainer">
      <PhotographerHeader photographer={photographer} />
      <MediaGallery key={photographer.id} media={media} photographerId={id} />
      <PhotographerStats
        totalLikes={media.reduce((acc, curr) => acc + curr.likes, 0)}
        dailyPrice={photographer.price}
      />
    </main>
  );
}

async function PhotographerRoute({ params }: PhotographerPageProps) {
  await connection();

  const { id } = await params;
  const photographerId = Number(id);

  if (!Number.isInteger(photographerId) || photographerId <= 0) {
    notFound();
  }

  return <PhotographerContent id={photographerId} />;
}

export default function PhotographerPage({ params }: PhotographerPageProps) {
  return (
    <Suspense
      fallback={
        <main className="pageContainer">
          <p role="status">Chargement du photographe...</p>
        </main>
      }
    >
      <PhotographerRoute params={params} />
    </Suspense>
  );
}
