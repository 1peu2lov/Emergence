import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <p className={styles.label}>Fragment</p>

      <Link
        href={`/shop/${product.slug}`}
        className={styles.link}
        aria-label={`Découvrir ${product.name}`}
      >
        <div className={styles.imageWrap}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 90vw, 480px"
            className={`${styles.image} ${styles.imageMain}`}
          />
          {product.hoverImage ? (
            <Image
              src={product.hoverImage}
              alt=""
              fill
              sizes="(max-width: 768px) 90vw, 480px"
              className={`${styles.image} ${styles.imageHover}`}
              aria-hidden
            />
          ) : null}

          <div className={styles.overlay} aria-hidden>
            <span className={styles.discover}>Découvrir</span>
          </div>
        </div>

        <div className={styles.info}>
          <h3 className={styles.name}>{product.name}</h3>
          <span className={styles.price}>{formatPrice(product.price)}</span>
        </div>
      </Link>
    </article>
  );
}
