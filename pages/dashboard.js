import Head from "next/head";
import styles from "../styles/Home.module.css";

export default function Dashboard() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Dashboard - Niyotics</title>
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Dashboard</h1>
      </main>
    </div>
  );
}
