import Tire from "../icons/Tire/Tire";
import styles from "./LoadingPulse.module.css";

/** Full-screen loading state: the wheel from the logo, turning. */
export default function LoadingPulse() {
  return (
    <div className={styles.container} role='status' aria-label='Loading'>
      <Tire className={styles.thunderIcon} aria-hidden='true' />
    </div>
  );
}
