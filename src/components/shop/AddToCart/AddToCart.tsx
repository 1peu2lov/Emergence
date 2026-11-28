"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button/Button";
import { useCart } from "@/context/CartContext";
import type { StockBySize } from "@/lib/inventory";
import type { Product } from "@/types/product";
import styles from "./AddToCart.module.css";

type AddToCartProps = {
  product: Product;
  stockBySize: StockBySize;
};

export function AddToCart({ product, stockBySize }: AddToCartProps) {
  const sizes = product.availableSizes ?? [];
  const { addItem, items } = useCart();

  const firstAvailable = useMemo(
    () => sizes.find((value) => (stockBySize[value] ?? 0) > 0) ?? "",
    [sizes, stockBySize],
  );

  const [size, setSize] = useState(firstAvailable);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!size && firstAvailable) {
      setSize(firstAvailable);
    }
  }, [firstAvailable, size]);

  const stockForSize = size ? (stockBySize[size] ?? 0) : 0;
  const inCart =
    items.find(
      (item) => item.productId === product.id && item.size === size,
    )?.quantity ?? 0;
  const remaining = Math.max(0, stockForSize - inCart);
  const canAdd = Boolean(size) && remaining > 0;

  const handleAdd = () => {
    if (!canAdd) {
      setError(
        remaining <= 0
          ? "Plus de stock disponible pour cette taille."
          : "Choisissez une taille.",
      );
      return;
    }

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
    setError(null);
  };

  return (
    <div className={styles.root}>
      {sizes.length > 0 ? (
        <fieldset className={styles.sizes}>
          <legend className="sr-only">Taille</legend>
          <div className={styles.options} role="radiogroup" aria-label="Taille">
            {sizes.map((value) => {
              const available = (stockBySize[value] ?? 0) > 0;
              return (
                <label
                  key={value}
                  className={[
                    styles.option,
                    available ? "" : styles.optionDisabled,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <input
                    type="radio"
                    name={`size-${product.id}`}
                    value={value}
                    checked={size === value}
                    disabled={!available}
                    onChange={() => {
                      setSize(value);
                      setAdded(false);
                      setError(null);
                    }}
                    className={styles.input}
                  />
                  <span className={styles.chip}>{value}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      ) : null}

      {size ? (
        <p className={styles.stockHint}>
          {stockForSize > 0
            ? `${stockForSize} en stock · ${remaining} restant(s) pour votre panier`
            : "Rupture de stock"}
        </p>
      ) : null}

      <Button
        type="button"
        variant="primary"
        className={styles.button}
        onClick={handleAdd}
        disabled={!canAdd}
      >
        Ajouter au panier
      </Button>

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      {added ? (
        <p className={styles.feedback} role="status" aria-live="polite">
          Ajouté au panier — {product.name}
          {size ? ` · ${size}` : ""}.
        </p>
      ) : null}
    </div>
  );
}
