'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { authService } from '@/services/auth.service';
import styles from '@/styles/navigation/authenticated-navbar.module.scss';

const HIDE_ON_PATHS = ['/', '/auth', '/onboarding'];

export function AuthenticatedNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const shouldHide = HIDE_ON_PATHS.some((prefix) =>
    prefix === '/' ? pathname === '/' : pathname.startsWith(prefix)
  );

  if (shouldHide) {
    return null;
  }

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await authService.logout();
    router.push('/auth/login');
    router.refresh();
    setIsLoggingOut(false);
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <Link href="/dashboard" className={styles.brand}>
          <span className={styles.brandIcon}>●</span>
          <span>foundryframe</span>
        </Link>

        <nav className={styles.links}>
          <Link
            href="/dashboard"
            className={`${styles.navLink} ${pathname.startsWith('/dashboard') ? styles.active : ''}`}
          >
            Dashboard
          </Link>
        </nav>

        <div className={styles.actions}>
          <button className={styles.logoutAction} onClick={handleLogout} disabled={isLoggingOut}>
            {isLoggingOut ? 'Logging out...' : 'Log Out'}
          </button>
        </div>
      </div>
    </header>
  );
}
