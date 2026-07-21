"use client";

import { useId, useState } from "react";
import type { FaqItem } from "@/data/contact";
import styles from "./FaqAccordion.module.css";

type FaqAccordionProps = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: FaqAccordionProps) {
  const baseId = useId();
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className={styles.section} aria-labelledby={`${baseId}-title`}>
      <div className={styles.inner}>
        <h2 id={`${baseId}-title`} className={styles.title}>
          FAQ
        </h2>
        <p className={styles.intro}>
          Les réponses aux questions les plus fréquentes.
        </p>

        <div className={styles.list}>
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${baseId}-${item.id}-panel`;
            const buttonId = `${baseId}-${item.id}-button`;

            return (
              <div key={item.id} className={styles.item}>
                <h3 className={styles.questionWrap}>
                  <button
                    id={buttonId}
                    type="button"
                    className={styles.question}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenId((current) =>
                        current === item.id ? null : item.id,
                      )
                    }
                  >
                    <span>{item.question}</span>
                    <span className={styles.icon} aria-hidden>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={[
                    styles.panel,
                    isOpen ? styles.panelOpen : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  hidden={!isOpen}
                >
                  <p className={styles.answer}>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
