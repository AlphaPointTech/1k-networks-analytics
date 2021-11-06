import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  return (
    <navbar className={styles.navbar}>
      <div className={styles.logoHolder}>
        <h3>Niyotics</h3>
      </div>

      <div className={styles.linkHolder}>
        <p className="btn outlined">Logout</p>
      </div>
    </navbar>
  );
}
