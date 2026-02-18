'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from '@/styles/navigation/guest-auth-navbar.module.scss';

const SHOW_ON_PATHS = ['/', '/auth'];

export function GuestAuthNavbar() {
  const pathname = usePathname();
  const shouldShow = SHOW_ON_PATHS.some((prefix) =>
    prefix === '/' ? pathname === '/' : pathname.startsWith(prefix)
  );

  if (!shouldShow) {
    return null;
  }

  const isLogin = pathname === '/auth/login';
  const isSignup = pathname === '/auth/signup';

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandIcon}>●</span>
          <span>foundryframe</span>
        </Link>

        <nav className={styles.links}>
          <Link href="/" className={styles.navLink}>
            Home
          </Link>
        </nav>

        <div className={styles.actions}>
          {!isLogin && (
            <Link href="/auth/login" className={styles.secondaryAction}>
              Log In
            </Link>
          )}
          {!isSignup && (
            <Link href="/auth/signup" className={styles.primaryAction}>
              Sign Up
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
