"use client";

import { SignOutButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/Button/Button";
import { adminPath } from "@/lib/admin-path";
import styles from "../page.module.css";

export default function AdminForbiddenPage() {
  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Accès refusé</h1>
      <p className={styles.lead}>
        Ce compte Clerk n’est pas autorisé à administrer Emergence.
        Déconnectez-vous et utilisez l’e-mail admin configuré (`ADMIN_EMAIL`).
      </p>
      <SignOutButton redirectUrl={adminPath("/login")}>
        <Button type="button" variant="primary">
          Se déconnecter
        </Button>
      </SignOutButton>
    </section>
  );
}
