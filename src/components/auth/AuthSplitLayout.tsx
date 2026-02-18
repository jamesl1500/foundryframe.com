import type { ReactNode } from 'react';
import styles from '@/styles/auth/auth-layout.module.scss';

interface AuthSplitLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthSplitLayout({ title, subtitle, children }: AuthSplitLayoutProps) {
  return (
    <div className={styles.container}>
      <aside className={styles.imagePanel}>
        <div className={styles.imageOverlay}>
          <h2>FoundryFrame</h2>
          <p>Build, discuss, and share projects with your community.</p>
        </div>
      </aside>

      <main className={styles.formPanel}>
        <div className={styles.formShell}>
          <header className={styles.header}>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </header>
          {children}
        </div>
      </main>
    </div>
  );
}
