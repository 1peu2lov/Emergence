import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

const HERO_VIDEO_SRC = "/media/hero/hero-video.mp4";
const HERO_FALLBACK_SRC = "/media/hero/hero-fallback.jpg";

export function Hero() {
  return (
    <section className={styles.hero} aria-label="Présentation Emergence">
      <div className={styles.media}>
        <Image
          src={HERO_FALLBACK_SRC}
          alt=""
          fill
          priority
          sizes="100vw"
          className={styles.fallback}
        />

        <video
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={HERO_FALLBACK_SRC}
          aria-hidden
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
        </video>

        <div className={styles.veil} aria-hidden />
      </div>

      <div className={styles.content}>
        <p className={styles.brand}>Emergence</p>
        <p className={styles.tagline}>Textile artisanal · Sérigraphie à la main</p>
        <Link href="/#shop" className={styles.cta}>
          Découvrir la collection
        </Link>
      </div>
    </section>
  );
}
