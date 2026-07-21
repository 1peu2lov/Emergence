import type { SVGProps } from "react";
import styles from "./DragonflyWing.module.css";

type DragonflyWingProps = SVGProps<SVGSVGElement> & {
  className?: string;
  mirrored?: boolean;
};

/**
 * Emplacement décoratif pour les ailes de libellule.
 * Remplacer facilement ce SVG par le fichier définitif fourni.
 */
export function DragonflyWing({
  className,
  mirrored = false,
  ...props
}: DragonflyWingProps) {
  const classes = [
    styles.wing,
    mirrored ? styles.mirrored : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      className={classes}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 398 238"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        className={styles.vein}
        d="M24 118C78 52 168 18 248 14C298 12 348 28 372 58C348 92 298 118 238 138C168 162 88 168 24 148"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        className={styles.vein}
        d="M40 96C92 54 170 34 246 38C304 42 348 64 366 92"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        className={styles.vein}
        d="M36 140C96 126 170 128 240 148C292 164 332 188 352 214"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        className={styles.membrane}
        d="M18 120C70 40 180 8 270 16C330 22 372 52 386 86C360 130 300 168 220 184C130 204 56 188 18 148Z"
        fill="currentColor"
        opacity="0.08"
      />
      <path
        className={styles.outline}
        d="M18 120C70 40 180 8 270 16C330 22 372 52 386 86C360 130 300 168 220 184C130 204 56 188 18 148Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        className={styles.vein}
        d="M70 70L210 150M110 48L250 128M150 36L290 110M190 28L320 96"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.45"
      />
    </svg>
  );
}
