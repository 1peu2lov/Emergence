import Link from "next/link";
import { footerLinks } from "@/data/navigation";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copyright}>
          © 2026 <strong>Emergence</strong>
        </p>

        <nav className={styles.nav} aria-label="Liens du pied de page">
          {footerLinks.map((link, index) => (
            <span key={link.href} className={styles.item}>
              {index > 0 ? (
                <span className={styles.dot} aria-hidden>
                  •
                </span>
              ) : null}
              <Link href={link.href} className={styles.link}>
                {link.label}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
