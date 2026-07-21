import styles from "./ShopPageNav.module.css";

type Crumb = {
  label: string;
  href?: string;
};

type ShopPageNavProps = {
  items: Crumb[];
};

export function ShopPageNav({ items }: ShopPageNavProps) {
  if (items.length === 0) return null;

  const backHref =
    [...items].reverse().find((item) => item.href)?.href ?? "/";

  return (
    <nav className={styles.nav} aria-label="Fil d’Ariane">
      <a href={backHref} className={styles.back}>
        ← Retour
      </a>

      <ol className={styles.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className={styles.item}>
              {index > 0 ? (
                <span className={styles.sep} aria-hidden>
                  /
                </span>
              ) : null}
              {item.href && !isLast ? (
                <a href={item.href} className={styles.link}>
                  {item.label}
                </a>
              ) : (
                <span className={styles.current} aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
