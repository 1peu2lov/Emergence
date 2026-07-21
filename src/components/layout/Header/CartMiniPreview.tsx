"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import styles from "./CartMiniPreview.module.css";

type CartMiniPreviewProps = {
  onNavigate?: () => void;
};

export function CartMiniPreview({ onNavigate }: CartMiniPreviewProps) {
  const { items, subtotal, removeItem } = useCart();

  if (items.length === 0) return null;

  return (
    <div className={styles.panel} role="region" aria-label="Aperçu du panier">
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={`${item.productId}-${item.size}`} className={styles.item}>
            <Link
              href={`/shop/${item.slug}`}
              className={styles.thumbLink}
              onClick={onNavigate}
            >
              <span className={styles.thumb}>
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="56px"
                  className={styles.thumbImage}
                />
              </span>
            </Link>

            <div className={styles.info}>
              <Link
                href={`/shop/${item.slug}`}
                className={styles.name}
                onClick={onNavigate}
              >
                {item.name}
              </Link>
              <p className={styles.meta}>
                Taille {item.size} · ×{item.quantity}
              </p>
              <p className={styles.price}>
                {formatPrice(item.price * item.quantity)}
              </p>
            </div>

            <button
              type="button"
              className={styles.remove}
              aria-label={`Retirer ${item.name} taille ${item.size}`}
              onClick={() => removeItem(item.productId, item.size)}
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.footer}>
        <div className={styles.subtotal}>
          <span>Sous-total</span>
          <strong>{formatPrice(subtotal)}</strong>
        </div>
        <Link href="/panier" className={styles.cta} onClick={onNavigate}>
          Voir le panier
        </Link>
      </div>
    </div>
  );
}
