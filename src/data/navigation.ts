export type NavLink = {
  label: string;
  href: string;
};

export const mainNavLinks: NavLink[] = [
  { label: "Shop", href: "/#shop" },
  { label: "Contact", href: "/#contact" },
];

export const footerLinks: NavLink[] = [
  { label: "Conditions générales de vente", href: "/cgv" },
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Conditions d’utilisation", href: "/conditions-utilisation" },
];
