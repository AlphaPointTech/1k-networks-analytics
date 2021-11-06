import Head from "next/head";
import styles from "../styles/Home.module.css";

export default function StoreReport() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Stores Report - Niyotics</title>
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Store Reports</h1>
      </main>
    </div>
  );
}
