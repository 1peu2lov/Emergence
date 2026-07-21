import type { Metadata } from "next";
import styles from "@/components/legal/LegalPage.module.css";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales d’Emergence — éditeur, hébergement, propriété intellectuelle et données personnelles.",
};

const SUMMARY_LINKS = [
  { href: "#article-1", label: "Éditeur du site" },
  { href: "#article-2", label: "Directeur de publication" },
  { href: "#article-3", label: "Hébergement" },
  { href: "#article-4", label: "Propriété intellectuelle" },
  { href: "#article-5", label: "Données personnelles" },
  { href: "#article-6", label: "Cookies" },
  { href: "#article-7", label: "Liens hypertextes" },
  { href: "#article-8", label: "Sécurité" },
  { href: "#article-9", label: "Loi applicable" },
  { href: "#article-10", label: "Contact" },
] as const;

export default function MentionsLegalesPage() {
  return (
    <section className={styles.page}>
      <div className={styles.container}>
        <header className={styles.hero}>
          <p className={styles.kicker}>Emergence</p>
          <h1 className={styles.title}>Mentions légales</h1>
          <p className={styles.update}>Dernière mise à jour : Avril 2026</p>
        </header>

        <div className={styles.layout}>
          <aside
            className={styles.summary}
            aria-label="Sommaire des mentions légales"
          >
            <p className={styles.summaryTitle}>Sommaire</p>
            <nav className={styles.summaryNav}>
              {SUMMARY_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={styles.summaryLink}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </aside>

          <div className={styles.content}>
            <section id="article-1" className={styles.article}>
              <h2>Article 1. Éditeur du site</h2>
              <ul>
                <li>
                  <strong>Nom de l’entreprise :</strong> EMERGENCE
                </li>
                <li>
                  <strong>Forme juridique :</strong> Entrepreneur Individuel
                </li>
                <li>
                  <strong>Représentant légal :</strong> Gaboriaud Cohen César
                </li>
                <li>
                  <strong>Adresse :</strong> 42 TER IMPASSE Waldeck Rousseau,
                  16000 Angoulême, France
                </li>
                <li>
                  <strong>Numéro SIRET :</strong> 10294116800019
                </li>
                <li>
                  <strong>Email :</strong>{" "}
                  <a href="mailto:contact@emergencewear.com">
                    contact@emergencewear.com
                  </a>
                </li>
                <li>
                  <strong>Site web :</strong> emergencewear.com
                </li>
              </ul>
            </section>

            <section id="article-2" className={styles.article}>
              <h2>Article 2. Directeur de la publication</h2>
              <p>
                Le directeur de la publication du site est Gaboriaud Cohen
                César.
              </p>
            </section>

            <section id="article-3" className={styles.article}>
              <h2>Article 3. Hébergement</h2>
              <p>Le site est hébergé par :</p>
              <ul>
                <li>
                  <strong>Nom de l’hébergeur :</strong> Bluehost
                </li>
                <li>
                  <strong>Adresse :</strong> emergencewear.com
                </li>
                <li>
                  <strong>Contact :</strong>{" "}
                  <a href="mailto:contact@emergencewear.com">
                    contact@emergencewear.com
                  </a>
                </li>
              </ul>
            </section>

            <section id="article-4" className={styles.article}>
              <h2>Article 4. Propriété intellectuelle</h2>
              <p>
                Tous les contenus présents sur le site, notamment les textes,
                images, logos, designs, vidéos et éléments graphiques, sont la
                propriété exclusive de Gaboriaud Cohen César, EMERGENCE, ou de
                ses partenaires.
              </p>
              <p>
                Toute reproduction, représentation ou diffusion totale ou
                partielle du site ou de son contenu est interdite sans
                autorisation écrite préalable, conformément aux articles L. 335-2
                et suivants du Code de la propriété intellectuelle.
              </p>
              <p>
                La marque EMERGENCE et son logo, le cas échéant, sont déposés et
                protégés.
              </p>
            </section>

            <section id="article-5" className={styles.article}>
              <h2>Article 5. Données personnelles, RGPD</h2>
              <p>
                La collecte et le traitement des données personnelles des
                utilisateurs du site sont régis par la Politique de
                confidentialité d’EMERGENCE.
              </p>
              <p>
                Le responsable du traitement est Gaboriaud Cohen César,
                représentant EMERGENCE.
              </p>
              <h3>Finalités du traitement</h3>
              <ul>
                <li>Gestion des commandes et livraisons ;</li>
                <li>Relation client, support et service après-vente ;</li>
                <li>
                  Marketing, newsletters et promotions uniquement avec
                  consentement ;
                </li>
                <li>Amélioration du site via des analyses et cookies.</li>
              </ul>
              <h3>Droits des utilisateurs</h3>
              <p>Les utilisateurs disposent notamment des droits suivants :</p>
              <ul>
                <li>Droit d’accès ;</li>
                <li>Droit de rectification ;</li>
                <li>Droit à l’effacement, aussi appelé droit à l’oubli ;</li>
                <li>Droit à la portabilité ;</li>
                <li>Droit d’opposition ;</li>
                <li>Droit à la limitation du traitement.</li>
              </ul>
              <p>
                Pour exercer ces droits, les utilisateurs peuvent contacter
                EMERGENCE à l’adresse suivante :{" "}
                <a href="mailto:contact@emergencewear.com">
                  contact@emergencewear.com
                </a>
                .
              </p>
              <h3>Durée de conservation</h3>
              <ul>
                <li>
                  <strong>Données clients :</strong> 5 ans après la dernière
                  commande ;
                </li>
                <li>
                  <strong>Données de prospection :</strong> 3 ans après le
                  dernier contact ;
                </li>
                <li>
                  <strong>Cookies :</strong> 13 mois maximum, sauf cookies
                  nécessaires au fonctionnement du site.
                </li>
              </ul>
            </section>

            <section id="article-6" className={styles.article}>
              <h2>Article 6. Données à caractère personnel et cookies</h2>
              <p>
                Dans le cadre de l’exploitation du site, l’éditeur est
                susceptible de collecter et traiter des données à caractère
                personnel, notamment via les formulaires de contact et les
                outils de mesure d’audience.
              </p>
              <p>
                Ces traitements sont réalisés conformément à la réglementation
                applicable, et en particulier au Règlement UE 2016/679 du 27
                avril 2016, dit RGPD, ainsi qu’à la loi n°78-17 du 6 janvier 1978
                modifiée.
              </p>
              <p>
                Les modalités de collecte, de traitement, de conservation et les
                droits des personnes concernées sont détaillés dans la Politique
                de confidentialité.
              </p>
            </section>

            <section id="article-7" className={styles.article}>
              <h2>Article 7. Liens hypertextes</h2>
              <p>
                Le site peut contenir des liens hypertextes pointant vers des
                sites internet tiers.
              </p>
              <p>
                EMERGENCE n’exerce aucun contrôle sur ces sites tiers et décline
                toute responsabilité quant à leur contenu ou leur conformité aux
                lois et règlements en vigueur.
              </p>
              <p>
                L’utilisateur accède à ces sites tiers à ses propres risques.
              </p>
            </section>

            <section id="article-8" className={styles.article}>
              <h2>Article 8. Sécurité</h2>
              <p>
                EMERGENCE met en place des mesures de sécurité afin de protéger
                les données des utilisateurs.
              </p>
              <ul>
                <li>Chiffrement SSL pour les paiements en ligne ;</li>
                <li>Accès restreint aux données sensibles ;</li>
                <li>Sauvegardes régulières des données.</li>
              </ul>
              <p>
                Cependant, aucune transmission de données sur internet n’est
                totalement sécurisée. EMERGENCE ne saurait être tenue responsable
                en cas de piratage ou de fuite de données due à une faille
                externe.
              </p>
            </section>

            <section id="article-9" className={styles.article}>
              <h2>Article 9. Loi applicable</h2>
              <p>
                Les présentes mentions légales sont régies par le droit français.
                Tout litige sera soumis à la compétence des tribunaux français.
              </p>
            </section>

            <section
              id="article-10"
              className={`${styles.article} ${styles.retractation}`}
            >
              <h2>Article 10. Contact</h2>
              <p>
                Pour toute question relative aux présentes mentions légales, les
                utilisateurs peuvent contacter EMERGENCE :
              </p>
              <ul>
                <li>
                  Par email :{" "}
                  <a href="mailto:contact@emergencewear.com">
                    contact@emergencewear.com
                  </a>{" "}
                  ;
                </li>
                <li>
                  Par courrier : EMERGENCE – 42 TER IMPASSE Waldeck Rousseau,
                  16000 Angoulême, France.
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
