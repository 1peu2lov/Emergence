"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { mainNavLinks } from "@/data/navigation";
import styles from "./Header.module.css";

const CART_COUNT: number = 0;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={[
        styles.header,
        styles.home,
        scrolled ? styles.scrolled : "",
        menuOpen ? styles.menuOpen : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          Emergence
        </Link>

        <button
          type="button"
          className={styles.burger}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className={styles.burgerLine} aria-hidden />
          <span className={styles.burgerLine} aria-hidden />
          <span className={styles.burgerLine} aria-hidden />
        </button>

        <nav
          id={menuId}
          className={styles.nav}
          aria-label="Navigation principale"
        >
          <ul className={styles.list}>
            {mainNavLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={styles.link}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/panier"
                className={styles.cartLink}
                aria-label={`Panier, ${CART_COUNT} article${CART_COUNT === 1 ? "" : "s"}`}
                onClick={closeMenu}
              >
                Panier
                <span className={styles.cartCount} aria-hidden>
                  {CART_COUNT}
                </span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
