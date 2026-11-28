import type { Metadata } from "next";
import { SignUp } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { adminPath } from "@/lib/admin-path";
import styles from "../login/page.module.css";

export const metadata: Metadata = {
  title: "Admin — inscription",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminSignUpPage() {
  if (await isAdminAuthenticated()) {
    redirect(adminPath());
  }

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Admin Emergence</h1>
      <p className={styles.lead}>
        Créez le compte Clerk admin avec l’e-mail autorisé (`ADMIN_EMAIL`),
        puis connectez-vous.
      </p>
      <div className={styles.clerk}>
        <SignUp
          routing="hash"
          forceRedirectUrl={adminPath()}
          fallbackRedirectUrl={adminPath()}
          signInUrl={adminPath("/login")}
        />
      </div>
    </section>
  );
}
