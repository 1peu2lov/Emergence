"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import styles from "./CartView.module.css";

export function CartView() {
  const {
    items,
    itemCount,
    subtotal,
    ready,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (!ready) {
    return (
      <div className={styles.root}>
        <p className={styles.loading}>Chargement du panier…</p>
      </div>
    );
  }

  return (
    <div className={styles.root}>
      <header className={styles.hero}>
        <p className={styles.kicker}>Emergence</p>
        <h1 className={styles.title}>Panier</h1>
        {items.length > 0 ? (
          <p className={styles.count}>
            {itemCount} article{itemCount > 1 ? "s" : ""}
          </p>
        ) : null}
      </header>

      {items.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyText}>Votre panier est vide.</p>
          <Link href="/shop" className={styles.emptyLink}>
            Continuer vos achats
          </Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <ul className={styles.list}>
            {items.map((item) => (
              <li
                key={`${item.productId}-${item.size}`}
                className={styles.item}
              >
                <Link href={`/shop/${item.slug}`} className={styles.thumbLink}>
                  <span className={styles.thumb}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="120px"
                      className={styles.thumbImage}
                    />
                  </span>
                </Link>

                <div className={styles.info}>
                  <div className={styles.infoTop}>
                    <div>
                      <Link href={`/shop/${item.slug}`} className={styles.name}>
                        {item.name}
                      </Link>
                      <p className={styles.meta}>Taille {item.size}</p>
                    </div>
                    <p className={styles.linePrice}>
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>

                  <div className={styles.actions}>
                    <div
                      className={styles.qty}
                      role="group"
                      aria-label={`Quantité pour ${item.name} taille ${item.size}`}
                    >
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        aria-label="Diminuer la quantité"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.size,
                            item.quantity - 1,
                          )
                        }
                      >
                        −
                      </button>
                      <span className={styles.qtyValue}>{item.quantity}</span>
                      <button
                        type="button"
                        className={styles.qtyBtn}
                        aria-label="Augmenter la quantité"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.size,
                            item.quantity + 1,
                          )
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className={styles.remove}
                      onClick={() => removeItem(item.productId, item.size)}
                    >
                      Retirer
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className={styles.summary} aria-label="Récapitulatif">
            <h2 className={styles.summaryTitle}>Récapitulatif</h2>
            <div className={styles.summaryRow}>
              <span>Sous-total</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <p className={styles.summaryNote}>
              Frais de livraison calculés à l’étape suivante.
            </p>
            <Button type="button" variant="primary" className={styles.checkout}>
              Commander
            </Button>
            <Link href="/shop" className={styles.continue}>
              Continuer vos achats
            </Link>
            <button type="button" className={styles.clear} onClick={clearCart}>
              Vider le panier
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
