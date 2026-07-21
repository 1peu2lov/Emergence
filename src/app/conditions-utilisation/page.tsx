import type { Metadata } from "next";
import styles from "@/components/legal/LegalPage.module.css";

export const metadata: Metadata = {
  title: "Conditions générales d’utilisation",
  description:
    "Conditions générales d’utilisation d’Emergence — accès à la plateforme, compte, contenu et responsabilités.",
};

const SUMMARY_LINKS = [
  { href: "#article-1", label: "Objet" },
  { href: "#article-2", label: "Définitions" },
  { href: "#article-3", label: "Accès à la plateforme" },
  { href: "#article-4", label: "Création de compte" },
  { href: "#article-5", label: "Règles de comportement" },
  { href: "#article-6", label: "Propriété intellectuelle" },
  { href: "#article-7", label: "Données personnelles" },
  { href: "#article-8", label: "Liens hypertextes" },
  { href: "#article-9", label: "Modification des CGU" },
  { href: "#article-10", label: "Litiges" },
  { href: "#article-11", label: "Divers" },
  { href: "#article-12", label: "Contact" },
] as const;

export default function ConditionsUtilisationPage() {
  return (
    <section className={styles.page}>
      <div className={styles.container}>
        <header className={styles.hero}>
          <p className={styles.kicker}>Emergence</p>
          <h1 className={styles.title}>Conditions générales d’utilisation</h1>
          <p className={styles.update}>Dernière mise à jour : Avril 2026</p>
        </header>

        <div className={styles.layout}>
          <aside
            className={styles.summary}
            aria-label="Sommaire des conditions générales d’utilisation"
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
              <h2>Article 1. Objet et champ d’application</h2>
              <p>
                Les présentes Conditions Générales d’Utilisation ont pour objet
                de définir les modalités d’accès et d’utilisation du site
                internet emergencewear.com, des applications mobiles
                éventuellement éditées par EMERGENCE, des pages officielles
                d’EMERGENCE sur les réseaux sociaux et de toute autre plateforme
                numérique.
              </p>
              <p>
                Ces différents supports sont ci-après collectivement désignés
                comme « la Plateforme ».
              </p>
              <p>
                La Plateforme est exploitée par EMERGENCE, entreprise
                individuelle immatriculée sous le nom de Gaboriaud Cohen César,
                dont le siège social est situé au 42 TER IMPASSE Waldeck
                Rousseau, 16000 Angoulême, France.
              </p>
              <p>
                L’accès et l’utilisation de la Plateforme sont subordonnés à
                l’acceptation intégrale et sans réserve des présentes CGU. Tout
                utilisateur qui n’accepte pas ces conditions est invité à ne pas
                utiliser la Plateforme.
              </p>
            </section>

            <section id="article-2" className={styles.article}>
              <h2>Article 2. Définitions</h2>
              <ul>
                <li>
                  <strong>Utilisateur :</strong> toute personne physique ou
                  morale accédant à la Plateforme.
                </li>
                <li>
                  <strong>Compte Utilisateur :</strong> espace personnel créé par
                  l’Utilisateur pour accéder à des fonctionnalités réservées de
                  la Plateforme.
                </li>
                <li>
                  <strong>Contenu :</strong> ensemble des éléments présents sur
                  la Plateforme, notamment textes, images, vidéos, logos, sons,
                  graphismes et toute œuvre protégée par un droit de propriété
                  intellectuelle.
                </li>
                <li>
                  <strong>Contenu Utilisateur :</strong> tout contenu publié par
                  un Utilisateur sur la Plateforme, notamment commentaires, avis,
                  images ou vidéos.
                </li>
                <li>
                  <strong>Services :</strong> ensemble des services proposés par
                  EMERGENCE via la Plateforme, notamment la vente en ligne de
                  produits.
                </li>
              </ul>
            </section>

            <section id="article-3" className={styles.article}>
              <h2>Article 3. Accès à la Plateforme</h2>
              <p>
                La Plateforme est accessible gratuitement, à l’exception des
                coûts de connexion internet supportés par l’Utilisateur.
              </p>
              <p>
                EMERGENCE se réserve le droit de modifier, suspendre ou
                interrompre temporairement ou définitivement l’accès à tout ou
                partie de la Plateforme, sans préavis, notamment pour des raisons
                de maintenance, de mise à jour ou en cas de force majeure.
              </p>
              <p>
                L’Utilisateur reconnaît que la responsabilité d’EMERGENCE ne
                saurait être engagée en cas d’impossibilité d’accès à la
                Plateforme pour des raisons indépendantes de sa volonté.
              </p>
            </section>

            <section id="article-4" className={styles.article}>
              <h2>Article 4. Création de compte</h2>
              <p>
                Pour accéder à certaines fonctionnalités de la Plateforme,
                notamment la passation de commandes, la création d’un Compte
                Utilisateur peut être requise.
              </p>
              <p>
                L’Utilisateur s’engage à fournir des informations exactes,
                complètes et à jour lors de la création de son Compte
                Utilisateur. Toute fausse déclaration ou omission est susceptible
                d’entraîner la suspension ou la fermeture du compte.
              </p>
              <p>
                L’Utilisateur est seul responsable de la confidentialité de ses
                identifiants de connexion, notamment son adresse email et son
                mot de passe. Il s’engage à ne pas les divulguer à des tiers et à
                informer immédiatement EMERGENCE en cas d’usage non autorisé de
                son compte.
              </p>
              <p>
                EMERGENCE se réserve le droit de supprimer tout Compte
                Utilisateur inactif depuis plus de douze mois.
              </p>
            </section>

            <section id="article-5" className={styles.article}>
              <h2>Article 5. Règles de comportement</h2>
              <p>
                L’Utilisateur s’engage à respecter les règles de comportement
                suivantes lors de l’utilisation de la Plateforme.
              </p>
              <h3>5.1. Interdictions générales</h3>
              <ul>
                <li>
                  Publier, transmettre ou rendre accessible tout contenu
                  illégal, notamment à caractère diffamatoire, injurieux,
                  pornographique, raciste, xénophobe ou incitant à la haine ou à
                  la violence.
                </li>
                <li>
                  Utiliser la Plateforme à des fins frauduleuses ou illicites,
                  notamment pour tromper, escroquer ou porter atteinte aux droits
                  d’autrui.
                </li>
                <li>
                  Perturber le fonctionnement de la Plateforme par l’envoi de
                  spam, de virus ou par toute autre action malveillante.
                </li>
                <li>
                  Usurper l’identité d’un tiers, y compris celle d’EMERGENCE ou
                  de ses partenaires.
                </li>
                <li>
                  Collecter ou exploiter les données personnelles d’autres
                  Utilisateurs sans leur consentement exprès.
                </li>
              </ul>
              <h3>5.2. Contenu Utilisateur</h3>
              <p>
                L’Utilisateur est seul responsable du contenu qu’il publie sur la
                Plateforme. Il garantit détenir tous les droits de propriété
                intellectuelle sur ce contenu et autorise EMERGENCE à l’utiliser
                conformément aux présentes CGU.
              </p>
              <p>
                EMERGENCE se réserve le droit de supprimer, sans préavis ni
                justification, tout Contenu Utilisateur qui violerait les
                présentes CGU ou la législation en vigueur.
              </p>
              <h3>5.3. Sanctions</h3>
              <p>
                En cas de manquement aux obligations prévues par les présentes
                CGU, EMERGENCE se réserve le droit de supprimer le contenu
                litigieux, de suspendre ou fermer le Compte Utilisateur
                concerné, ou d’engager des poursuites judiciaires.
              </p>
            </section>

            <section id="article-6" className={styles.article}>
              <h2>Article 6. Propriété intellectuelle</h2>
              <h3>6.1. Droits d’EMERGENCE</h3>
              <p>
                Tous les contenus présents sur la Plateforme, à l’exception des
                Contenus Utilisateurs, sont la propriété exclusive de Gaboriaud
                Cohen César, EMERGENCE, ou de ses partenaires.
              </p>
              <p>
                La marque EMERGENCE, ainsi que son logo le cas échéant, sont
                déposés et protégés par le droit des marques français et
                international.
              </p>
              <h3>6.2. Licence d’utilisation</h3>
              <p>
                EMERGENCE accorde à l’Utilisateur une licence d’utilisation
                limitée, non exclusive, non transférable et révocable pour
                consulter la Plateforme à titre strictement personnel et non
                commercial, ainsi que pour partager des liens vers la
                Plateforme, à condition de ne pas en altérer le contenu ni de
                suggérer un partenariat ou une affiliation avec EMERGENCE.
              </p>
              <h3>6.3. Interdictions</h3>
              <p>
                Toute reproduction, représentation, modification, distribution
                ou exploitation commerciale des contenus ou des marques
                d’EMERGENCE, sans autorisation écrite préalable, est strictement
                interdite.
              </p>
              <p>
                Toute utilisation non autorisée des contenus ou des marques
                d’EMERGENCE constitue une contrefaçon au sens des articles L.
                335-2 et suivants du Code de la propriété intellectuelle,
                passible de sanctions civiles et pénales.
              </p>
            </section>

            <section id="article-7" className={styles.article}>
              <h2>Article 7. Données personnelles et cookies</h2>
              <p>
                La collecte et le traitement des données personnelles des
                Utilisateurs sont régis par la Politique de Confidentialité
                d’EMERGENCE, accessible sur la Plateforme et faisant partie
                intégrante des présentes CGU.
              </p>
              <p>
                L’Utilisateur est informé que la Plateforme peut utiliser des
                cookies conformément à la Politique de Confidentialité. En
                utilisant la Plateforme, l’Utilisateur accepte l’utilisation de
                ces cookies.
              </p>
            </section>

            <section id="article-8" className={styles.article}>
              <h2>Article 8. Liens hypertextes</h2>
              <p>
                La Plateforme peut contenir des liens hypertextes pointant vers
                des sites internet tiers.
              </p>
              <p>
                EMERGENCE n’exerce aucun contrôle sur ces sites tiers et décline
                toute responsabilité quant à leur contenu, leur exactitude ou
                leur conformité aux lois et règlements en vigueur.
              </p>
              <p>
                L’Utilisateur accède à ces sites tiers à ses propres risques.
              </p>
            </section>

            <section id="article-9" className={styles.article}>
              <h2>Article 9. Modification des CGU</h2>
              <p>
                EMERGENCE se réserve le droit de modifier les présentes CGU à
                tout moment, notamment pour s’adapter aux évolutions
                législatives, jurisprudentielles, éditoriales ou techniques.
              </p>
              <p>
                Les modifications seront publiées sur la Plateforme et entreront
                en vigueur dès leur publication.
              </p>
              <p>
                L’Utilisateur est invité à consulter régulièrement les CGU. La
                poursuite de l’utilisation de la Plateforme après publication
                des modifications vaut acceptation des nouvelles CGU.
              </p>
            </section>

            <section id="article-10" className={styles.article}>
              <h2>Article 10. Loi applicable et règlement des litiges</h2>
              <p>Les présentes CGU sont régies par le droit français.</p>
              <p>
                Tout litige relatif à l’interprétation ou à l’exécution des
                présentes CGU sera soumis à la compétence des tribunaux
                français, nonobstant les règles de conflit de lois.
              </p>
              <p>
                En cas de litige, les parties s’engagent à tenter de le résoudre
                à l’amiable avant toute action en justice.
              </p>
            </section>

            <section id="article-11" className={styles.article}>
              <h2>Article 11. Divers</h2>
              <p>
                Si une clause des présentes CGU est jugée nulle ou inapplicable
                par une autorité compétente, les autres clauses demeurent en
                vigueur.
              </p>
              <p>
                Le fait pour EMERGENCE de ne pas se prévaloir d’une clause des
                présentes CGU ne constitue pas une renonciation à ses droits.
              </p>
              <p>
                Les présentes CGU constituent l’intégralité de l’accord entre
                EMERGENCE et l’Utilisateur, à l’exclusion de tout autre document
                ou accord antérieur.
              </p>
            </section>

            <section
              id="article-12"
              className={`${styles.article} ${styles.retractation}`}
            >
              <h2>Article 12. Contact</h2>
              <p>
                Pour toute question relative aux présentes CGU, l’Utilisateur
                peut contacter EMERGENCE :
              </p>
              <ul>
                <li>
                  Par email :{" "}
                  <a href="mailto:contact@emergencewear.com">
                    contact@emergencewear.com
                  </a>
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
