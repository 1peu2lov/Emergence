import { siteContact } from "@/data/contact";
import styles from "./ContactInfo.module.css";

export function ContactInfo() {
  const phone = siteContact.phone.trim();

  return (
    <section className={styles.section} aria-label="Coordonnées">
      <ul className={styles.list}>
        <li className={styles.item}>
          <p className={styles.label}>E-mail</p>
          <a href={`mailto:${siteContact.email}`} className={styles.value}>
            {siteContact.email}
          </a>
        </li>

        <li className={styles.item}>
          <p className={styles.label}>Téléphone</p>
          {phone ? (
            <a href={`tel:${phone.replace(/\s+/g, "")}`} className={styles.value}>
              {phone}
            </a>
          ) : (
            <a href={`mailto:${siteContact.email}`} className={styles.value}>
              Sur demande par e-mail
            </a>
          )}
        </li>

        <li className={styles.item}>
          <p className={styles.label}>Lieu</p>
          <p className={styles.value}>{siteContact.address}</p>
        </li>
      </ul>
    </section>
  );
}
