import Image from "next/image";
import Link from "next/link";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton/DeleteProductButton";
import { adminPath } from "@/lib/admin-path";
import { formatPrice } from "@/lib/format";
import type { ProductRecord } from "@/lib/products";
import styles from "./ProductList.module.css";

type ProductListProps = {
  products: ProductRecord[];
};

export function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return <p className={styles.empty}>Aucun produit pour le moment.</p>;
  }

  return (
    <ul className={styles.list}>
      {products.map((product) => (
        <li key={product.id} className={styles.item}>
          <div className={styles.thumb}>
            <Image
              src={product.image}
              alt=""
              fill
              sizes="80px"
              className={styles.image}
            />
          </div>
          <div className={styles.meta}>
            <p className={styles.name}>{product.name}</p>
            <p className={styles.sub}>
              {product.slug} · {formatPrice(product.price)}
              {product.featured ? " · featured" : ""}
            </p>
          </div>
          <div className={styles.actions}>
            <Link
              href={adminPath(`/products/${product.id}/edit`)}
              className={styles.edit}
            >
              Modifier
            </Link>
            <DeleteProductButton id={product.id} name={product.name} />
          </div>
        </li>
      ))}
    </ul>
  );
}
