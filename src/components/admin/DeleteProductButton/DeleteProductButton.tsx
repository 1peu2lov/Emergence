"use client";

import { deleteProductAction } from "@/app/admin/product-actions";
import { Button } from "@/components/ui/Button/Button";

type DeleteProductButtonProps = {
  id: string;
  name: string;
};

export function DeleteProductButton({ id, name }: DeleteProductButtonProps) {
  return (
    <form action={deleteProductAction}>
      <input type="hidden" name="id" value={id} />
      <Button
        type="submit"
        variant="secondary"
        onClick={(event) => {
          if (!window.confirm(`Supprimer « ${name} » et son stock ?`)) {
            event.preventDefault();
          }
        }}
      >
        Supprimer
      </Button>
    </form>
  );
}
