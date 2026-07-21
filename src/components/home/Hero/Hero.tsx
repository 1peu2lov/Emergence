import styles from "./Hero.module.css";

const HERO_VIDEO_SRC = "/media/hero/hero-video.mp4";

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Présentation Emergence">
      <video
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      >
        <source src={HERO_VIDEO_SRC} type="video/mp4" />
      </video>
    </section>
  );
}
