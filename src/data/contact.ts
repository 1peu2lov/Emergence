export const siteContact = {
  email: "contact@emergencewear.com",
  /** À remplacer dès que le numéro public est confirmé */
  phone: "",
  address: "42 TER IMPASSE Waldeck Rousseau, 16000 Angoulême, France",
  city: "Angoulême, France",
} as const;

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const contactFaq: FaqItem[] = [
  {
    id: "livraison",
    question: "Quels sont les délais de livraison ?",
    answer:
      "Les délais dépendent de la disponibilité des pièces et du mode d’expédition choisi. Ils sont indiqués avant la validation de la commande. En cas de retard, nous vous informons par e-mail.",
  },
  {
    id: "retour",
    question: "Puis-je retourner un article ?",
    answer:
      "Oui. Conformément au droit de rétractation, vous disposez de 14 jours après réception pour retourner un article non porté, dans son emballage d’origine, avec étiquette et facture. Les frais de retour sont à votre charge, sauf produit défectueux ou non conforme.",
  },
  {
    id: "entretien",
    question: "Comment entretenir mes pièces Emergence ?",
    answer:
      "Lavez de préférence à 30 °C, sur l’envers. Évitez le sèche-linge. Un repassage doux est possible si besoin. La sérigraphie artisanale demande un soin particulier pour préserver le motif.",
  },
  {
    id: "unique",
    question: "Pourquoi chaque pièce est-elle unique ?",
    answer:
      "Chaque création est imprimée à la main au carrousel sérigraphique. De légères variations d’encre et de rendu font partie du caractère artisanal d’Emergence.",
  },
  {
    id: "commande",
    question: "Comment suivre ou modifier ma commande ?",
    answer:
      "Après confirmation, un e-mail récapitulatif vous est envoyé. Pour une modification ou une annulation avant expédition, contactez-nous sous 24 h à contact@emergencewear.com.",
  },
  {
    id: "taille",
    question: "Comment choisir ma taille ?",
    answer:
      "Les coupes sont pensées pour un confort boxy / oversize. En cas de doute entre deux tailles, privilégiez la plus grande, ou écrivez-nous : nous vous conseillons volontiers.",
  },
];
