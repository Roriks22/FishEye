import Image from "next/image";
import Link from "next/link";
import styles from "./not-found.module.scss";
import { assetUrl } from "@/features/shared/lib/assetUrl";

export default function PhotographerNotFound() {
  return (
    <main className={styles.page}>
      <Link href="/" className={styles.logoLink} aria-label="FishEye - Accueil">
        <Image
          src={assetUrl("FishEye.png")}
          alt="FishEye"
          width={200}
          height={50}
          priority
        />
      </Link>

      <section className={styles.message} aria-labelledby="not-found-title">
        <p className={styles.code}>404</p>
        <h1 id="not-found-title" className={styles.title}>
          Photographe introuvable
        </h1>
        <p className={styles.description}>
          La page que vous recherchez n’existe pas ou n’est plus disponible.
        </p>
        <Link href="/" className={styles.homeLink}>
          Retour à l’accueil
        </Link>
      </section>
    </main>
  );
}
