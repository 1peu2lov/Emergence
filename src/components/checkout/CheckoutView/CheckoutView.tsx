"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button/Button";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import styles from "./CheckoutView.module.css";

type PaymentMethod = "stripe";

export function CheckoutView() {
  const router = useRouter();
  const formId = useId();
  const { items, itemCount, subtotal, ready } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("stripe");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (items.length === 0 && !submitted) {
      router.replace("/panier");
    }
  }, [ready, items.length, submitted, router]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  if (!ready) {
    return (
      <div className={styles.root}>
        <p className={styles.loading}>Chargement…</p>
      </div>
    );
  }

  if (items.length === 0 && !submitted) {
    return (
      <div className={styles.root}>
        <p className={styles.loading}>Redirection vers le panier…</p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className={styles.root}>
        <header className={styles.hero}>
          <p className={styles.kicker}>Emergence</p>
          <h1 className={styles.title}>Paiement</h1>
        </header>
        <div className={styles.notice} role="status">
          <h2 className={styles.noticeTitle}>Stripe arrive bientôt</h2>
          <p>
            Votre commande est prête côté panier. Le paiement sécurisé via
            Stripe sera branché ici prochainement.
          </p>
          <Link href="/panier" className={styles.noticeLink}>
            Retour au panier
          </Link>
        </div>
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
        <p className={styles.kicker}>Emergence</p>
        <h1 className={styles.title}>Paiement</h1>
        <p className={styles.lead}>
          {itemCount} article{itemCount > 1 ? "s" : ""} — finalisez votre
          commande.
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
                  E-mail
                </label>
                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={styles.input}
                  placeholder="votre@email.com"
                />
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor={`${formId}-first`} className={styles.label}>
                    Prénom
                  </label>
                  <input
                    id={`${formId}-first`}
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    required
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor={`${formId}-last`} className={styles.label}>
                    Nom
                  </label>
                  <input
                    id={`${formId}-last`}
                    name="lastName"
                    type="text"
                    autoComplete="family-name"
                    required
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor={`${formId}-address`} className={styles.label}>
                  Adresse
                </label>
                <input
                  id={`${formId}-address`}
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor={`${formId}-zip`} className={styles.label}>
                    Code postal
                  </label>
                  <input
                    id={`${formId}-zip`}
                    name="postalCode"
                    type="text"
                    autoComplete="postal-code"
                    required
                    className={styles.input}
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor={`${formId}-city`} className={styles.label}>
                    Ville
                  </label>
                  <input
                    id={`${formId}-city`}
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                    className={styles.input}
                  />
                </div>
              </div>
            </div>
          </section>

          <section
            className={styles.block}
            aria-labelledby={`${formId}-payment`}
          >
            <h2 id={`${formId}-payment`} className={styles.blockTitle}>
              Moyen de paiement
            </h2>

            <div
              className={styles.methods}
              role="radiogroup"
              aria-label="Moyen de paiement"
            >
              <label
                className={[
                  styles.method,
                  paymentMethod === "stripe" ? styles.methodActive : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="stripe"
                  checked={paymentMethod === "stripe"}
                  onChange={() => setPaymentMethod("stripe")}
                  className={styles.methodInput}
                />
                <span className={styles.methodBody}>
                  <span className={styles.methodName}>Carte bancaire</span>
                  <span className={styles.methodMeta}>
                    Paiement sécurisé via Stripe
                  </span>
                </span>
              </label>
            </div>

            {/* Emplacement prévu pour Stripe Elements / Payment Element */}
            <div
              className={styles.stripeSlot}
              data-stripe-slot="payment-element"
              aria-label="Zone de paiement Stripe"
            >
              <p className={styles.stripePlaceholder}>
                Le formulaire Stripe (Payment Element) sera intégré ici.
              </p>
              <ul className={styles.stripeHints}>
                <li>Cartes Visa, Mastercard, etc.</li>
                <li>Paiement chiffré SSL</li>
                <li>Aucune donnée bancaire stockée par Emergence</li>
              </ul>
            </div>
          </section>

          <Button type="submit" variant="primary" className={styles.submit}>
            Payer {formatPrice(subtotal)}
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
              <span>Calculée après adresse</span>
            </div>
            <div className={`${styles.totalRow} ${styles.totalStrong}`}>
              <span>Total</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
