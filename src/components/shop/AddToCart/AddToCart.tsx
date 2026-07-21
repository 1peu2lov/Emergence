"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types/product";
import styles from "./AddToCart.module.css";

type AddToCartProps = {
  product: Product;
};

export function AddToCart({ product }: AddToCartProps) {
  const sizes = product.availableSizes ?? [];
  const [size, setSize] = useState(sizes[0] ?? "");
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const handleAdd = () => {
    if (!size && sizes.length > 0) return;

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      quantity: 1,
    });
    setAdded(true);
  };

  return (
    <div className={styles.root}>
      {sizes.length > 0 ? (
        <fieldset className={styles.sizes}>
          <legend className="sr-only">Taille</legend>
          <div className={styles.options} role="radiogroup" aria-label="Taille">
            {sizes.map((value) => (
              <label key={value} className={styles.option}>
                <input
                  type="radio"
                  name={`size-${product.id}`}
                  value={value}
                  checked={size === value}
                  onChange={() => {
                    setSize(value);
                    setAdded(false);
                  }}
                  className={styles.input}
                />
                <span className={styles.chip}>{value}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <Button
        type="button"
        variant="primary"
        className={styles.button}
        onClick={handleAdd}
        disabled={!size && sizes.length > 0}
      >
        Ajouter au panier
      </Button>

      {added ? (
        <p className={styles.feedback} role="status" aria-live="polite">
          Ajouté au panier — {product.name}
          {size ? ` · ${size}` : ""}.
        </p>
      ) : null}
    </div>
  );
}
