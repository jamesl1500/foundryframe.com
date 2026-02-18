'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';
import { authService } from '@/services/auth.service';
import styles from '@/styles/auth/auth-form.module.scss';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const result = await authService.login({ email, password });
    setMessage(result.message);
    setIsError(!result.success);
    setIsSubmitting(false);

    if (result.success) {
      router.push('/onboarding');
    }
  };

  return (
    <AuthSplitLayout title="Welcome back" subtitle="Log in to your FoundryFrame account.">
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Log in'}
        </button>

        {message ? (
          <p className={`${styles.message} ${isError ? styles.error : styles.success}`}>{message}</p>
        ) : null}

        <div className={styles.row}>
          <Link className={styles.link} href="/auth/forgot-password">
            Forgot password?
          </Link>
          <Link className={styles.link} href="/auth/signup">
            Create account
          </Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
}
