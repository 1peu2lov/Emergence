"use client";

import { SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import { adminPath } from "@/lib/admin-path";
import styles from "./AdminNav.module.css";

type AdminNavProps = {
  current: "dashboard" | "products" | "stock" | "orders";
};

export function AdminNav({ current }: AdminNavProps) {
  return (
    <div className={styles.bar}>
      <nav className={styles.nav} aria-label="Admin">
        <Link
          href={adminPath()}
          className={current === "dashboard" ? styles.active : undefined}
        >
          Tableau de bord
        </Link>
        <Link
          href={adminPath("/products")}
          className={current === "products" ? styles.active : undefined}
        >
          Produits
        </Link>
        <Link
          href={adminPath("/stock")}
          className={current === "stock" ? styles.active : undefined}
        >
          Stock
        </Link>
        <Link
          href={adminPath("/orders")}
          className={current === "orders" ? styles.active : undefined}
        >
          Commandes
        </Link>
      </nav>
      <SignOutButton redirectUrl={adminPath("/login")}>
        <Button type="button" variant="secondary">
          Déconnexion
        </Button>
      </SignOutButton>
    </div>
  );
}
