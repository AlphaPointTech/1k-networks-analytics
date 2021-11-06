import Head from "next/head";
import styles from "../styles/Home.module.css";

export default function SalesReport() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Sales Report - Niyotics</title>
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>Sales reports</h1>
      </main>
    </div>
  );
}
