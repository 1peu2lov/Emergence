"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button/Button";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import styles from "./CheckoutView.module.css";

const shippingFeeEuros = Number(
  process.env.NEXT_PUBLIC_SHIPPING_FEE_EUR ?? "0",
);

export function CheckoutView() {
  const router = useRouter();
  const formId = useId();
  const { items, itemCount, subtotal, ready } = useCart();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shipping =
    Number.isFinite(shippingFeeEuros) && shippingFeeEuros > 0
      ? shippingFeeEuros
      : 0;
  const total = subtotal + shipping;

  useEffect(() => {
    if (!ready) return;
    if (items.length === 0) {
      router.replace("/panier");
    }
  }, [ready, items.length, router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim() || undefined,
          items: items.map((item) => ({
            productId: item.productId,
            size: item.size,
            quantity: item.quantity,
          })),
        }),
      });

      const data = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !data.url) {
        setError(data.error ?? "Impossible de démarrer le paiement.");
        setLoading(false);
        return;
      }

      window.location.assign(data.url);
    } catch {
      setError("Erreur réseau. Réessayez.");
      setLoading(false);
    }
  };

  if (!ready) {
    return (
      <div className={styles.root}>
        <p className={styles.loading}>Chargement…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.root}>
        <p className={styles.loading}>Redirection vers le panier…</p>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <nav className={styles.nav} aria-label="Fil d’Ariane">
        <a href="/panier" className={styles.back}>
          ← Retour au panier
        </a>
        <ol className={styles.crumbs}>
          <li>
            <a href="/panier">Panier</a>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page">Paiement</li>
        </ol>
      </nav>

      <header className={styles.hero}>
        <h1 className={styles.title}>Paiement</h1>
        <p className={styles.lead}>
          {itemCount} article{itemCount > 1 ? "s" : ""} — vous serez redirigé
          vers Stripe Checkout pour payer en toute sécurité.
        </p>
      </header>

      <div className={styles.layout}>
        <form
          id={formId}
          className={styles.form}
          onSubmit={handleSubmit}
          noValidate={false}
        >
          <section className={styles.block} aria-labelledby={`${formId}-coord`}>
            <h2 id={`${formId}-coord`} className={styles.blockTitle}>
              Coordonnées
            </h2>
            <div className={styles.fields}>
              <div className={styles.field}>
                <label htmlFor={`${formId}-email`} className={styles.label}>
                  E-mail (optionnel)
                </label>
                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={styles.input}
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <p className={styles.summaryNote}>
                L’adresse de livraison sera demandée sur la page Stripe.
              </p>
            </div>
          </section>

          <section
            className={styles.block}
            aria-labelledby={`${formId}-payment`}
          >
            <h2 id={`${formId}-payment`} className={styles.blockTitle}>
              Moyen de paiement
            </h2>
            <div className={styles.stripeSlot}>
              <p className={styles.stripePlaceholder}>
                Carte bancaire via Stripe Checkout (Visa, Mastercard, etc.).
                Aucune donnée bancaire n’est stockée par Emergence.
              </p>
            </div>
          </section>

          {error ? (
            <p className={styles.error} role="alert">
              {error}
            </p>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            className={styles.submit}
            disabled={loading}
          >
            {loading ? "Redirection…" : `Payer ${formatPrice(total)}`}
          </Button>
          <p className={styles.legal}>
            En confirmant, vous acceptez les{" "}
            <a href="/cgv">conditions générales de vente</a>.
          </p>
        </form>

        <aside className={styles.summary} aria-label="Récapitulatif commande">
          <h2 className={styles.summaryTitle}>Commande</h2>
          <ul className={styles.summaryList}>
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.size}`}
                className={styles.summaryItem}
              >
                <span className={styles.summaryThumb}>
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="64px"
                    className={styles.summaryImage}
                  />
                </span>
                <div className={styles.summaryInfo}>
                  <p className={styles.summaryName}>{item.name}</p>
                  <p className={styles.summaryMeta}>
                    Taille {item.size} · ×{item.quantity}
                  </p>
                </div>
                <p className={styles.summaryPrice}>
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className={styles.totals}>
            <div className={styles.totalRow}>
              <span>Sous-total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className={styles.totalRow}>
              <span>Livraison</span>
              <span>
                {shipping > 0 ? formatPrice(shipping) : "Offerte"}
              </span>
            </div>
            <div className={`${styles.totalRow} ${styles.totalStrong}`}>
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
