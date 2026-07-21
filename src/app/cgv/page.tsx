import type { Metadata } from "next";
import styles from "@/components/legal/LegalPage.module.css";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description:
    "Conditions générales de vente d’Emergence — commandes, livraison, rétractation et garanties.",
};

const SUMMARY_LINKS = [
  { href: "#article-1", label: "Objet" },
  { href: "#article-2", label: "Définitions" },
  { href: "#article-3", label: "Commandes" },
  { href: "#article-4", label: "Produits" },
  { href: "#article-5", label: "Prix" },
  { href: "#article-6", label: "Paiement" },
  { href: "#article-7", label: "Livraison" },
  { href: "#article-8", label: "Transfert des risques" },
  { href: "#article-9", label: "Rétractation" },
  { href: "#article-10", label: "Garanties légales" },
  { href: "#article-11", label: "Responsabilité" },
  { href: "#article-12", label: "Force majeure" },
  { href: "#article-13", label: "Propriété intellectuelle" },
  { href: "#article-14", label: "Litiges" },
  { href: "#article-15", label: "Divers" },
  { href: "#article-16", label: "Contact" },
  { href: "#retractation", label: "Formulaire de rétractation" },
] as const;

export default function CgvPage() {
  return (
    <section className={styles.page}>
      <div className={styles.container}>
        <header className={styles.hero}>
          <p className={styles.kicker}>Emergence</p>
          <h1 className={styles.title}>Conditions générales de vente</h1>
          <p className={styles.update}>Dernière mise à jour : Avril 2026</p>
        </header>

        <div className={styles.layout}>
          <aside
            className={styles.summary}
            aria-label="Sommaire des conditions générales de vente"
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
                Les présentes Conditions Générales de Vente s’appliquent à
                toutes les ventes de produits effectuées à distance par
                EMERGENCE, entreprise individuelle immatriculée sous le nom de
                Gaboriaud Cohen César, dont le siège social est situé au 42 TER
                IMPASSE Waldeck Rousseau, 16000 Angoulême, France.
              </p>
              <p>
                Les produits concernés incluent notamment les vêtements,
                accessoires, articles divers, objets dérivés et articles de
                sport.
              </p>
              <p>
                Les présentes CGV s’appliquent aux particuliers et aux
                professionnels, sauf stipulation contraire. En passant commande,
                le Client accepte sans réserve les présentes conditions. En cas
                de désaccord, le Client est invité à ne pas passer commande.
              </p>
            </section>

            <section id="article-2" className={styles.article}>
              <h2>Article 2. Définitions</h2>
              <ul>
                <li>
                  <strong>Client :</strong> toute personne physique ou morale
                  passant une commande sur la plateforme.
                </li>
                <li>
                  <strong>Commande :</strong> demande d’achat de produits
                  effectuée par le Client via la plateforme.
                </li>
                <li>
                  <strong>Produits :</strong> vêtements, accessoires, articles
                  divers, objets dérivés et articles de sport vendus par
                  EMERGENCE.
                </li>
                <li>
                  <strong>Confirmation de Commande :</strong> email envoyé par
                  EMERGENCE pour confirmer la réception et l’acceptation de la
                  commande.
                </li>
                <li>
                  <strong>Contrat :</strong> accord entre EMERGENCE et le Client,
                  formé par la validation de la commande et l’envoi de la
                  Confirmation de Commande.
                </li>
              </ul>
            </section>

            <section id="article-3" className={styles.article}>
              <h2>Article 3. Commandes</h2>
              <h3>3.1. Passation de commande</h3>
              <p>
                Pour passer commande, le Client doit sélectionner les produits
                sur la plateforme, remplir le formulaire de commande avec ses
                informations de livraison et de paiement, valider son panier
                après vérification, puis recevoir un email de Confirmation de
                Commande.
              </p>
              <h3>3.2. Acceptation de la commande</h3>
              <p>
                La Confirmation de Commande ne vaut pas acceptation définitive
                de la commande par EMERGENCE. EMERGENCE se réserve le droit de
                refuser une commande en cas d’informations incomplètes ou
                erronées, de suspicion de fraude, de rupture de stock, de
                non-respect des présentes CGV ou d’événement de force majeure.
              </p>
              <p>
                Le Client sera informé par email en cas de refus ou
                d’annulation de sa commande.
              </p>
              <h3>3.3. Modification ou annulation</h3>
              <p>
                Avant expédition, le Client peut annuler ou modifier sa commande
                en contactant EMERGENCE à l’adresse{" "}
                <a href="mailto:contact@emergencewear.com">
                  contact@emergencewear.com
                </a>{" "}
                sous 24 heures après la Confirmation de Commande. Après
                expédition, aucune modification ou annulation n’est possible,
                sauf accord exprès d’EMERGENCE.
              </p>
            </section>

            <section id="article-4" className={styles.article}>
              <h2>Article 4. Produits</h2>
              <h3>4.1. Description des produits</h3>
              <p>
                Les produits sont décrits sur la plateforme avec des photos, des
                caractéristiques techniques telles que la taille, la couleur ou
                la matière, ainsi qu’un prix TTC. Les photos sont non
                contractuelles, sauf mention contraire.
              </p>
              <p>
                EMERGENCE s’engage à fournir des informations précises, mais ne
                peut garantir l’absence totale d’erreurs typographiques ou
                visuelles.
              </p>
              <h3>4.2. Disponibilité</h3>
              <p>
                Les produits sont proposés dans la limite des stocks disponibles.
                En cas d’indisponibilité, EMERGENCE informe le Client par email
                et lui propose un remboursement intégral ou un échange avec un
                produit équivalent si celui-ci est disponible.
              </p>
              <h3>4.3. Personnalisation</h3>
              <p>
                Si EMERGENCE propose des produits personnalisables, le Client
                devra valider un bon à tirer avant confirmation de la commande.
                Aucun remboursement ou retour ne sera accepté en cas d’erreur de
                personnalisation imputable au Client.
              </p>
            </section>

            <section id="article-5" className={styles.article}>
              <h2>Article 5. Prix</h2>
              <p>
                Les prix sont indiqués en euros et toutes taxes comprises. Les
                frais de livraison sont précisés avant validation de la commande
                et peuvent dépendre du poids, du volume, de l’adresse de
                livraison et du mode de livraison choisi.
              </p>
              <p>
                EMERGENCE se réserve le droit de modifier ses prix à tout
                moment. Les produits commandés seront facturés au prix en
                vigueur au moment de la validation de la commande.
              </p>
              <p>
                Les promotions et codes de réduction sont valables selon les
                conditions indiquées sur la plateforme. Un code de réduction ne
                peut être utilisé qu’une seule fois par Client et par commande.
                EMERGENCE se réserve le droit d’annuler un code de réduction en
                cas d’usage frauduleux.
              </p>
            </section>

            <section id="article-6" className={styles.article}>
              <h2>Article 6. Paiement</h2>
              <p>
                Les moyens de paiement acceptés sont notamment la carte bancaire
                via un prestataire sécurisé, ainsi que PayPal.
              </p>
              <p>
                Les paiements en ligne sont sécurisés via un protocole SSL.
                EMERGENCE ne stocke aucune donnée bancaire : les paiements sont
                traités par des prestataires certifiés.
              </p>
              <p>
                Si le paiement échoue ou n’est pas reçu dans les 7 jours suivant
                la commande, EMERGENCE se réserve le droit d’annuler la commande
                sans préavis. Le Client sera informé par email avant toute
                annulation.
              </p>
              <p>
                Une facture est envoyée par email après expédition de la
                commande. Pour les professionnels, une facture pro est disponible
                sur demande.
              </p>
            </section>

            <section id="article-7" className={styles.article}>
              <h2>Article 7. Livraison</h2>
              <p>
                Les délais de livraison sont indiqués sur la plateforme et
                dépendent de la disponibilité des produits ainsi que du mode de
                livraison choisi.
              </p>
              <p>
                En cas de retard, EMERGENCE informe le Client par email et peut
                proposer un remboursement partiel si le retard dépasse 15 jours,
                ou l’annulation de la commande avec remboursement intégral.
              </p>
              <p>
                Les modes de livraison peuvent inclure la livraison standard, la
                livraison express ou le retrait en magasin si applicable.
              </p>
              <p>
                La livraison est effectuée à l’adresse indiquée lors de la
                commande. Le Client est seul responsable de l’exactitude de son
                adresse.
              </p>
              <p>
                À la réception, le Client doit vérifier l’état du colis. Si le
                colis est endommagé, il doit le refuser et contacter EMERGENCE
                sous 48 heures à{" "}
                <a href="mailto:contact@emergencewear.com">
                  contact@emergencewear.com
                </a>
                . Si un produit est manquant ou non conforme, il doit le
                signaler sous 14 jours à compter de la réception.
              </p>
            </section>

            <section id="article-8" className={styles.article}>
              <h2>Article 8. Transfert de propriété et des risques</h2>
              <p>
                La propriété des produits est transférée au Client à la
                livraison. Les risques de perte ou d’endommagement sont
                transférés au Client dès la remise du colis par le transporteur.
              </p>
            </section>

            <section id="article-9" className={styles.article}>
              <h2>Article 9. Droit de rétractation</h2>
              <p>
                Conformément à l’article L. 221-18 du Code de la consommation, le
                Client dispose d’un délai de 14 jours pour exercer son droit de
                rétractation sans motif, à compter de la réception de sa
                commande.
              </p>
              <p>
                Pour exercer ce droit, le Client doit envoyer un email à{" "}
                <a href="mailto:contact@emergencewear.com">
                  contact@emergencewear.com
                </a>{" "}
                ou utiliser le formulaire de rétractation disponible sur la
                plateforme. Les produits doivent être retournés dans leur
                emballage d’origine, non utilisés, avec leur étiquette et leur
                facture.
              </p>
              <p>
                Les frais de retour sont à la charge du Client, sauf si le
                produit est défectueux ou si la livraison est non conforme à la
                commande.
              </p>
              <p>
                Le remboursement sera effectué sous 14 jours après réception des
                produits retournés, via le même moyen de paiement que celui
                utilisé pour la commande.
              </p>
              <p>
                Le droit de rétractation ne s’applique pas aux produits
                personnalisés, aux produits périssables ou scellés ouverts par
                le Client, ni aux produits vendus à prix réduit dans le cadre de
                certaines promotions spéciales.
              </p>
            </section>

            <section id="article-10" className={styles.article}>
              <h2>Article 10. Garanties légales</h2>
              <p>
                EMERGENCE garantit que les produits sont conformes à la
                description donnée sur la plateforme et adaptés à l’usage
                habituellement attendu.
              </p>
              <p>
                La garantie de conformité est valable 2 ans à compter de la
                livraison pour les particuliers.
              </p>
              <p>
                En cas de vice caché découvert après l’achat, le Client peut
                demander le remplacement du produit, un remboursement ou une
                réparation si celle-ci est possible.
              </p>
              <p>
                Pour bénéficier des garanties, le Client doit signaler le défaut
                par email à{" "}
                <a href="mailto:contact@emergencewear.com">
                  contact@emergencewear.com
                </a>{" "}
                sous 2 mois après sa découverte, fournir une preuve d’achat et
                retourner le produit défectueux.
              </p>
            </section>

            <section id="article-11" className={styles.article}>
              <h2>Article 11. Responsabilité</h2>
              <p>
                EMERGENCE ne saurait être tenue responsable des retards de
                livraison dus à des causes indépendantes de sa volonté, des
                dommages indirects résultant de l’utilisation des produits, ou
                des erreurs et omissions dans les descriptions des produits sauf
                dol ou faute lourde.
              </p>
              <p>
                La responsabilité d’EMERGENCE est limitée au montant de la
                commande concernée.
              </p>
            </section>

            <section id="article-12" className={styles.article}>
              <h2>Article 12. Force majeure</h2>
              <p>
                EMERGENCE ne sera pas tenue responsable en cas d’événement de
                force majeure, notamment en cas de grèves, lock-out, troubles
                sociaux, catastrophes naturelles, pandémies, épidémies ou pannes
                techniques majeures.
              </p>
              <p>
                En cas de force majeure, EMERGENCE informera le Client et lui
                proposera soit un report de livraison, soit l’annulation de la
                commande avec remboursement intégral.
              </p>
            </section>

            <section id="article-13" className={styles.article}>
              <h2>Article 13. Propriété intellectuelle</h2>
              <p>
                Tous les produits, contenus et marques, notamment EMERGENCE et
                ses logos, sont la propriété exclusive de Gaboriaud Cohen César.
              </p>
              <p>
                Le Client ne peut reproduire, modifier ou exploiter ces éléments
                sans autorisation écrite.
              </p>
            </section>

            <section id="article-14" className={styles.article}>
              <h2>Article 14. Loi applicable et règlement des litiges</h2>
              <p>
                Les présentes CGV sont régies par le droit français. Tout litige
                relatif à l’interprétation ou à l’exécution des présentes CGV
                sera soumis à la compétence des tribunaux français.
              </p>
              <p>
                En cas de litige, les parties s’engagent à tenter de le résoudre
                à l’amiable avant toute action en justice.
              </p>
            </section>

            <section id="article-15" className={styles.article}>
              <h2>Article 15. Divers</h2>
              <p>
                Si une clause des présentes CGV est jugée nulle ou inapplicable,
                les autres clauses demeurent en vigueur.
              </p>
              <p>
                Le fait pour EMERGENCE de ne pas se prévaloir d’une clause des
                présentes CGV ne constitue pas une renonciation à ses droits.
              </p>
              <p>
                Les présentes CGV constituent l’intégralité de l’accord entre
                EMERGENCE et le Client, à l’exclusion de tout autre document ou
                accord antérieur.
              </p>
            </section>

            <section id="article-16" className={styles.article}>
              <h2>Article 16. Contact</h2>
              <p>
                Pour toute question relative aux présentes CGV, le Client peut
                contacter EMERGENCE :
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

            <section
              id="retractation"
              className={`${styles.article} ${styles.retractation}`}
            >
              <h2>Annexe. Formulaire de rétractation</h2>
              <p>
                Je vous notifie par la présente ma rétractation du contrat
                portant sur la vente du bien ci-dessous :
              </p>
              <ul>
                <li>Nom du Client :</li>
                <li>Adresse :</li>
                <li>Email :</li>
                <li>Numéro de commande :</li>
                <li>Date de commande :</li>
                <li>Produit(s) concerné(s) :</li>
                <li>Raison de la rétractation, facultatif :</li>
                <li>Date :</li>
                <li>Signature, si envoi postal :</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
