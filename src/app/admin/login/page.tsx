import type { Metadata } from "next";
import { SignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { adminPath } from "@/lib/admin-path";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Admin — connexion",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (await isAdminAuthenticated()) {
    redirect(adminPath());
  }

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Admin Emergence</h1>
      <p className={styles.lead}>
        Connexion sécurisée via Clerk (e-mail / magic link). Activez la 2FA
        dans votre compte Clerk.
      </p>
      <div className={styles.clerk}>
        <SignIn
          routing="hash"
          forceRedirectUrl={adminPath()}
          fallbackRedirectUrl={adminPath()}
          withSignUp={false}
          transferable={false}
          appearance={{
            elements: {
              footerAction: { display: "none" },
            },
          }}
        />
      </div>
    </section>
  );
}
