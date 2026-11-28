"use client";

import { useActionState, useMemo, useState } from "react";
import type { AdminActionState } from "@/app/admin/actions";
import {
  createProductAction,
  updateProductAction,
} from "@/app/admin/product-actions";
import { Button } from "@/components/ui/Button/Button";
import { DEFAULT_SIZES } from "@/lib/product-constants";
import type { StockBySize } from "@/lib/inventory";
import type { ProductRecord } from "@/lib/products";
import { slugify } from "@/lib/slugify";
import styles from "./ProductForm.module.css";

type ProductFormProps = {
  mode: "create" | "edit";
  product?: ProductRecord;
  stockBySize?: StockBySize;
  created?: boolean;
};

const initialState: AdminActionState = {};

export function ProductForm({
  mode,
  product,
  stockBySize = {},
  created = false,
}: ProductFormProps) {
  const action = mode === "create" ? createProductAction : updateProductAction;
  const [state, formAction, pending] = useActionState(action, initialState);
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [sizes, setSizes] = useState<string[]>(
    product?.availableSizes?.length
      ? product.availableSizes
      : [...DEFAULT_SIZES],
  );

  const descriptionDefault = useMemo(
    () => (product?.description ?? []).join("\n\n"),
    [product],
  );

  const toggleSize = (size: string) => {
    setSizes((current) =>
      current.includes(size)
        ? current.filter((value) => value !== size)
        : [...current, size],
    );
  };

  return (
    <form action={formAction} className={styles.form}>
      {mode === "edit" && product ? (
        <input type="hidden" name="id" value={product.id} />
      ) : null}

      {created ? (
        <p className={styles.success} role="status">
          Produit créé. Vous pouvez encore ajuster les détails.
        </p>
      ) : null}
      {state.success ? (
        <p className={styles.success} role="status">
          {state.success}
        </p>
      ) : null}
      {state.error ? (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      ) : null}

      <div className={styles.grid}>
        <label className={styles.field}>
          <span>Nom</span>
          <input
            name="name"
            required
            value={name}
            onChange={(event) => {
              const next = event.target.value;
              setName(next);
              if (!slugTouched) setSlug(slugify(next));
            }}
          />
        </label>

        <label className={styles.field}>
          <span>Slug (URL)</span>
          <input
            name="slug"
            required
            value={slug}
            onChange={(event) => {
              setSlugTouched(true);
              setSlug(event.target.value);
            }}
          />
        </label>

        <label className={styles.field}>
          <span>Prix (€)</span>
          <input
            name="price"
            type="number"
            min={0}
            step="0.01"
            required
            defaultValue={product?.price ?? 34.99}
          />
        </label>

        <label className={styles.field}>
          <span>Description courte</span>
          <input
            name="shortDescription"
            defaultValue={product?.shortDescription ?? ""}
          />
        </label>
      </div>

      <label className={styles.field}>
        <span>Description (paragraphes séparés par une ligne vide)</span>
        <textarea
          name="description"
          rows={10}
          defaultValue={descriptionDefault}
          required
        />
      </label>

      <fieldset className={styles.fieldset}>
        <legend>Tailles</legend>
        <div className={styles.sizes}>
          {DEFAULT_SIZES.map((size) => (
            <label key={size} className={styles.check}>
              <input
                type="checkbox"
                name="sizes"
                value={size}
                checked={sizes.includes(size)}
                onChange={() => toggleSize(size)}
              />
              {size}
            </label>
          ))}
        </div>
        <label className={styles.field}>
          <span>Tailles custom (séparées par des virgules)</span>
          <input
            name="customSizes"
            placeholder="XXL, Unique…"
            defaultValue={sizes
              .filter((size) => !(DEFAULT_SIZES as readonly string[]).includes(size))
              .join(", ")}
          />
        </label>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend>Stock initial / actuel</legend>
        <div className={styles.stockGrid}>
          {sizes.map((size) => (
            <label key={size} className={styles.field}>
              <span>{size}</span>
              <input
                name={`stock_${size}`}
                type="number"
                min={0}
                step={1}
                defaultValue={stockBySize[size] ?? (mode === "create" ? 10 : 0)}
              />
            </label>
          ))}
        </div>
      </fieldset>

      <label className={styles.check}>
        <input
          type="checkbox"
          name="featured"
          defaultChecked={product?.featured ?? true}
        />
        Afficher sur l’accueil (featured)
      </label>

      <fieldset className={styles.fieldset}>
        <legend>Images</legend>

        <label className={styles.field}>
          <span>
            Image principale {mode === "create" ? "(obligatoire)" : "(laisser vide pour conserver)"}
          </span>
          <input
            name="image"
            type="file"
            accept="image/*"
            required={mode === "create"}
          />
          {product?.image ? (
            <span className={styles.hint}>Actuelle : {product.image}</span>
          ) : null}
        </label>

        <label className={styles.field}>
          <span>Image hover (optionnel)</span>
          <input name="hoverImage" type="file" accept="image/*" />
          {product?.hoverImage ? (
            <>
              <span className={styles.hint}>Actuelle : {product.hoverImage}</span>
              <label className={styles.check}>
                <input type="checkbox" name="clearHover" />
                Supprimer l’image hover
              </label>
            </>
          ) : null}
        </label>

        <label className={styles.field}>
          <span>Galerie (plusieurs fichiers possibles)</span>
          <input name="gallery" type="file" accept="image/*" multiple />
        </label>

        {mode === "edit" && product && product.gallery.length > 0 ? (
          <div className={styles.galleryKeep}>
            <p className={styles.hint}>Images galerie à conserver :</p>
            {product.gallery.map((url) => (
              <label key={url} className={styles.check}>
                <input
                  type="checkbox"
                  name="keepGallery"
                  value={url}
                  defaultChecked
                />
                <span className={styles.hint}>{url}</span>
              </label>
            ))}
          </div>
        ) : null}
      </fieldset>

      <Button type="submit" variant="primary" disabled={pending}>
        {pending
          ? "Enregistrement…"
          : mode === "create"
            ? "Créer le produit"
            : "Enregistrer"}
      </Button>
    </form>
  );
}
