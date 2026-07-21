import type { Metadata } from "next";
import { ContactInfo } from "@/components/contact/ContactInfo/ContactInfo";
import { FaqAccordion } from "@/components/contact/FaqAccordion/FaqAccordion";
import { ContactSection } from "@/components/home/ContactSection/ContactSection";
import { contactFaq } from "@/data/contact";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Emergence — e-mail, adresse à Angoulême, formulaire et FAQ.",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.title}>Contact</h1>
        <p className={styles.lead}>
          Une question sur une pièce, une commande ou l’atelier ? Écrivez-nous.
        </p>
      </header>

      <ContactInfo />
      <ContactSection showTitle={false} id="formulaire" />
      <FaqAccordion items={contactFaq} />
    </div>
  );
}
