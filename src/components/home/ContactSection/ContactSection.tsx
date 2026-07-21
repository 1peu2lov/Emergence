"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button/Button";
import { DragonflyWing } from "@/components/ui/DragonflyWing/DragonflyWing";
import styles from "./ContactSection.module.css";

type FormStatus = "idle" | "success";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const INITIAL_STATE: FormState = {
  name: "",
  email: "",
  message: "",
};

type ContactSectionProps = {
  showTitle?: boolean;
  id?: string;
};

export function ContactSection({
  showTitle = true,
  id = "contact",
}: ContactSectionProps) {
  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("success");
    setValues(INITIAL_STATE);
  };

  return (
    <section
      className={styles.section}
      id={id}
      aria-labelledby={showTitle ? "contact-title" : undefined}
      aria-label={showTitle ? undefined : "Formulaire de contact"}
    >
      <DragonflyWing className={styles.wing} mirrored />

      <div className={styles.content}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate={false}>
          {showTitle ? (
            <h2 id="contact-title" className={styles.title}>
              Contact
            </h2>
          ) : null}

          <div className={styles.field}>
            <label htmlFor="contact-name" className={styles.label}>
              Nom
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  name: event.target.value,
                }))
              }
              className={styles.input}
              placeholder="Votre nom"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-email" className={styles.label}>
              E-mail
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  email: event.target.value,
                }))
              }
              className={styles.input}
              placeholder="votre@email.com"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contact-message" className={styles.label}>
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={8}
              value={values.message}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  message: event.target.value,
                }))
              }
              className={styles.textarea}
              placeholder="Votre message"
            />
          </div>

          <Button type="submit" variant="secondary" className={styles.submit}>
            Envoyer
          </Button>

          {status === "success" ? (
            <p className={styles.success} role="status" aria-live="polite">
              Merci ! Votre message a bien été préparé. L’envoi réel sera
              connecté prochainement.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
