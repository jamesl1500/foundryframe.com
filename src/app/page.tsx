import Link from "next/link";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Welcome to FoundryFrame</h1>
          <p>Sign up or log in to continue, then complete onboarding to set up your profile.</p>
        </div>
        <div className={styles.ctas}>
          <Link className={styles.primary} href="/auth/signup">
            Create account
          </Link>
          <Link className={styles.secondary} href="/auth/login">
            Log in
          </Link>
        </div>
      </main>
    </div>
  );
}
