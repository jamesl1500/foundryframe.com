/**
 * DashboardClient
 * ----
 * This component renders the dashboard for authenticated users.
 * It displays user-specific information and provides access to various features.
 * 
 * @packageDocumentation
 * @module DashboardClient
 */
import styles from '@/styles/pages/authenticated/dashboard.module.scss';

export default function DashboardClient({ user, supabase }: { user: any, supabase: any }) {
  return (
    <div className={styles.page}>
      <main className={styles.pageInner}>
        <div className={styles.headline}>
            <div className={styles.headlineInner}>
                <h1>Dashboard</h1>
                <p>Welcome, {user.email}. You are onboarded and authenticated.</p>
            </div>
        </div>
        <div className={styles.content}>
            <div className={styles.contentInner}>
                <div className={styles.contentLeft}>
                    Posts
                </div>
                <div className={styles.contentRight}>
                    Cards
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}