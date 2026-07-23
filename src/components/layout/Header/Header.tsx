"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CartMiniPreview } from "@/components/layout/Header/CartMiniPreview";
import { useCart } from "@/context/CartContext";
import { mainNavLinks } from "@/data/navigation";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { itemCount, ready } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartPreviewOpen, setCartPreviewOpen] = useState(false);
  const menuId = useId();
  const cartPreviewId = useId();
  const closePreviewTimeout = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const cartCount = ready ? itemCount : 0;
  const hasCartItems = cartCount > 0;

  const clearClosePreviewTimeout = () => {
    if (closePreviewTimeout.current) {
      clearTimeout(closePreviewTimeout.current);
      closePreviewTimeout.current = null;
    }
  };

  const openCartPreview = () => {
    if (!hasCartItems) return;
    clearClosePreviewTimeout();
    setCartPreviewOpen(true);
  };

  const scheduleCloseCartPreview = () => {
    clearClosePreviewTimeout();
    closePreviewTimeout.current = setTimeout(() => {
      setCartPreviewOpen(false);
    }, 180);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setCartPreviewOpen(false);
  };

  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }

    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setCartPreviewOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!hasCartItems) {
      clearClosePreviewTimeout();
      setCartPreviewOpen(false);
    }
  }, [hasCartItems]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setCartPreviewOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearClosePreviewTimeout();
    };
  }, []);

  return (
    <header
      className={[
        styles.header,
        isHome ? styles.home : "",
        isHome && scrolled ? styles.scrolled : "",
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
          onClick={() => {
            setCartPreviewOpen(false);
            setMenuOpen((open) => !open);
          }}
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
            <li
              className={[
                styles.cartItem,
                hasCartItems ? styles.cartItemHasItems : "",
                cartPreviewOpen ? styles.cartItemOpen : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onMouseEnter={openCartPreview}
              onMouseLeave={scheduleCloseCartPreview}
            >
              <Link
                href="/panier"
                className={styles.cartLink}
                aria-label={`Panier, ${cartCount} article${cartCount === 1 ? "" : "s"}`}
                aria-expanded={hasCartItems ? cartPreviewOpen : undefined}
                aria-controls={hasCartItems ? cartPreviewId : undefined}
                onFocus={openCartPreview}
                onBlur={(event) => {
                  const next = event.relatedTarget;
                  if (
                    next instanceof Node &&
                    event.currentTarget
                      .closest(`.${styles.cartItem}`)
                      ?.contains(next)
                  ) {
                    return;
                  }
                  scheduleCloseCartPreview();
                }}
                onClick={closeMenu}
              >
                Panier
                <span className={styles.cartCount} aria-hidden>
                  {cartCount}
                </span>
              </Link>

              {hasCartItems ? (
                <div
                  id={cartPreviewId}
                  className={[
                    styles.cartPreview,
                    cartPreviewOpen ? styles.cartPreviewOpen : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onMouseEnter={openCartPreview}
                  onMouseLeave={scheduleCloseCartPreview}
                >
                  <CartMiniPreview
                    onNavigate={() => {
                      clearClosePreviewTimeout();
                      closeMenu();
                    }}
                  />
                </div>
              ) : null}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
