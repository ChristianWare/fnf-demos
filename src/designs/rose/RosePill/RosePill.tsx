import styles from "./RosePill.module.css";

/** The small flower on each side of the pill. */
function Flower() {
  return (
    <svg viewBox='0 0 24 24' className={styles.flower} aria-hidden='true'>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
        <ellipse
          key={r}
          cx='12'
          cy='6'
          rx='2.6'
          ry='4.2'
          transform={`rotate(${r} 12 12)`}
        />
      ))}
      <circle cx='12' cy='12' r='2.4' className={styles.middle} />
    </svg>
  );
}

/** The Rosé section label: "About us", "Services"… in a pill with a flower
 *  on each side: white, or see-through with white words on a dark section.
 *  Spacing around it is the section's to set. */
export default function RosePill({
  text,
  tone = "light",
  className = "",
}: {
  text: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={`${styles.pill} ${tone === "dark" ? styles.dark : ""} ${className}`}
    >
      <Flower />
      <span>{text}</span>
      <Flower />
    </p>
  );
}
