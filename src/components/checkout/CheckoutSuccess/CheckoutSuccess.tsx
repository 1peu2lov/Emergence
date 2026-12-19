"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "@/context/CartContext";
import styles from "../CheckoutView/CheckoutView.module.css";

export function CheckoutSuccess() {
  const { clearCart, ready } = useCart();

  useEffect(() => {
    if (!ready) return;
    clearCart();
  }, [ready, clearCart]);

  return (
    <div className={styles.root}>
      <header className={styles.hero}>
        <h1 className={styles.title}>Merci</h1>
        <p className={styles.lead}>Votre paiement a bien été enregistré.</p>
      </header>
      <div className={styles.notice} role="status">
        <h2 className={styles.noticeTitle}>Commande confirmée</h2>
        <p>
          Un reçu Stripe vous sera envoyé si un e-mail a été fourni. Le stock
          est mis à jour dès confirmation du paiement.
        </p>
        <Link href="/shop" className={styles.noticeLink}>
          Retour à la boutique
        </Link>
      </div>
    </div>
  );
}
