import styles from "./CollectionBanner.module.css";

const ITEMS = Array.from({ length: 8 }, () => "Nouvelle Collection");

export function CollectionBanner() {
  return (
    <div className={styles.banner} role="presentation">
      <p className="sr-only">Nouvelle Collection</p>
      <div className={styles.track} aria-hidden="true">
        <div className={styles.group}>
          {ITEMS.map((label, index) => (
            <span key={`a-${index}`} className={styles.item}>
              {label}
            </span>
          ))}
        </div>
        <div className={styles.group}>
          {ITEMS.map((label, index) => (
            <span key={`b-${index}`} className={styles.item}>
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
