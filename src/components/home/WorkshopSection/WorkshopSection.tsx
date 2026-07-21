import Image from "next/image";
import { DragonflyWing } from "@/components/ui/DragonflyWing/DragonflyWing";
import styles from "./WorkshopSection.module.css";

export function WorkshopSection() {
  return (
    <section
      className={styles.section}
      id="atelier"
      aria-labelledby="atelier-title"
    >
      <div className={styles.titleBand}>
        <DragonflyWing className={`${styles.wing} ${styles.wingLeft}`} />
        <h2 id="atelier-title" className={styles.title}>
          L’atelier
        </h2>
        <DragonflyWing
          className={`${styles.wing} ${styles.wingRight}`}
          mirrored
        />
      </div>

      <div className={styles.editorial}>
        <div className={styles.col}>
          <figure className={`${styles.image} ${styles.portrait}`}>
            <Image
              src="/media/workshop/atelier-1.jpg"
              alt="Détail d’une pièce Emergence en cours de création"
              fill
              sizes="(max-width: 900px) 92vw, 40vw"
            />
          </figure>

          <div className={styles.text}>
            <p>
              L’Emergence est l’étape de la vie d’une libellule où elle déploie
              ses ailes. L’image de la libellule est centrale et accompagne la
              marque dans son évolution.
            </p>
          </div>
        </div>

        <div className={styles.col}>
          <div className={`${styles.text} ${styles.topText}`}>
            <p>
              Emergence a été créée par César Gaboriaud-Cohen. Elle répond à un
              besoin croissant de produire des pièces éthiques, responsables et
              porteuses de messages puissants.
            </p>
            <p>
              L’objectif de la marque est de promouvoir le textile comme un art
              à part entière, de lutter contre la fast fashion et de rendre ce
              type de pièces premium accessibles.
            </p>
            <p>
              La production est 100 % artisanale et chaque pièce est imprimée à
              la main à l’aide d’un carrousel sérigraphique. Chaque création est
              donc unique et aucune ne se ressemble parfaitement.
            </p>
          </div>

          <figure className={`${styles.image} ${styles.square}`}>
            <Image
              src="/media/workshop/atelier-2.jpg"
              alt="Atelier de sérigraphie Emergence"
              fill
              sizes="(max-width: 900px) 92vw, 40vw"
            />
          </figure>

          <figure className={`${styles.image} ${styles.landscape}`}>
            <Image
              src="/media/workshop/atelier-3.jpg"
              alt="Impression artisanale sur textile"
              fill
              sizes="(max-width: 900px) 92vw, 40vw"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
