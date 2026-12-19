import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/checkout/CheckoutView/CheckoutView.module.css";

export const metadata: Metadata = {
  title: "Paiement annulé",
  robots: { index: false, follow: false },
};

export default function PaiementAnnulePage() {
  return (
    <div className={styles.root}>
      <header className={styles.hero}>
        <h1 className={styles.title}>Annulé</h1>
        <p className={styles.lead}>Le paiement n’a pas été finalisé.</p>
      </header>
      <div className={styles.notice} role="status">
        <h2 className={styles.noticeTitle}>Aucun débit</h2>
        <p>
          Votre panier est toujours disponible. Vous pouvez réessayer quand
          vous voulez.
        </p>
        <Link href="/paiement" className={styles.noticeLink}>
          Retour au paiement
        </Link>
        {" · "}
        <Link href="/panier" className={styles.noticeLink}>
          Voir le panier
        </Link>
      </div>
    </div>
  );
}
