import styles from "./DragonflyWing.module.css";

type DragonflyWingProps = {
  className?: string;
  mirrored?: boolean;
};

const WING_SRC = "/media/aile_libellule.svg";

export function DragonflyWing({
  className,
  mirrored = false,
}: DragonflyWingProps) {
  const classes = [
    styles.wing,
    mirrored ? styles.mirrored : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG décoratif local
    <img
      className={classes}
      src={WING_SRC}
      alt=""
      aria-hidden="true"
      draggable={false}
    />
  );
}
