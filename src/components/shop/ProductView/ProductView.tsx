"use client";

import Image from "next/image";
import { useState } from "react";
import { AddToCart } from "@/components/shop/AddToCart/AddToCart";
import { formatPrice } from "@/lib/format";
import type { StockBySize } from "@/lib/inventory";
import type { Product } from "@/types/product";
import styles from "./ProductView.module.css";

type ProductViewProps = {
  product: Product;
  stockBySize: StockBySize;
};

export function ProductView({ product, stockBySize }: ProductViewProps) {
  const gallery =
    product.gallery.length > 0 ? product.gallery : [product.image];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = gallery[activeIndex] ?? product.image;

  return (
    <div className={styles.root}>
      <div className={styles.top}>
        <div className={styles.media}>
          <Image
            src={activeImage}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 960px) 92vw, 48vw"
            className={styles.mainImage}
          />
        </div>

        <div className={styles.details}>
          <h1 className={styles.title}>{product.name}</h1>
          <p className={styles.price}>{formatPrice(product.price)}</p>

          <div className={styles.detailsBlock}>
            <h2 className={styles.detailsHeading}>
              Details &amp; caractéristiques
            </h2>
            <div className={styles.description}>
              {product.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <AddToCart product={product} stockBySize={stockBySize} />
        </div>
      </div>

      {gallery.length > 1 ? (
        <ul className={styles.gallery} aria-label="Galerie produit">
          {gallery.map((src, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={`${src}-${index}`}>
                <button
                  type="button"
                  className={[
                    styles.thumb,
                    isActive ? styles.thumbActive : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  aria-label={`Voir l’image ${index + 1}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 960px) 22vw, 200px"
                    className={styles.thumbImage}
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
