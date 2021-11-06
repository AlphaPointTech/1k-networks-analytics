import styles from "../styles/Sidebar.module.css";
import { IoMdAnalytics } from "react-icons/io";
import { HiDocumentReport } from "react-icons/hi";
import { GrAnalytics } from "react-icons/gr";
import Link from "next/link";
import { useRouter } from "next/router";

export default function Sidebar() {
  const router = useRouter();
  console.log({ router });
  return (
    <div className={styles.sidebar}>
      <ul className={styles.navigation}>
        <li className={router.pathname === "/dashboard" ? styles.active : ""}>
          <Link href="/dashboard">
            <a>
              <IoMdAnalytics />
              <p>Dashboard</p>
            </a>
          </Link>
        </li>
        <li
          className={router.pathname === "/store-reports" ? styles.active : ""}
        >
          <Link href="/store-reports">
            <a>
              <HiDocumentReport />
              <p>Store Reports</p>
            </a>
          </Link>
        </li>
        <li
          className={router.pathname === "/sales-report" ? styles.active : ""}
        >
          <Link href="/sales-report">
            <a>
              <GrAnalytics />
              <p>Sales Reports</p>
            </a>
          </Link>
        </li>
      </ul>
    </div>
  );
}
