'use client';

import Link from 'next/link';
import { FormEvent, useMemo, useState } from 'react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';
import { authService } from '@/services/auth.service';
import styles from '@/styles/auth/auth-form.module.scss';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const origin = useMemo(() => {
    if (typeof window === 'undefined') {
      return '';
    }

    return window.location.origin;
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const result = await authService.forgotPassword(email, `${origin}/auth/reset-password`);

    setMessage(result.message);
    setIsError(!result.success);
    setIsSubmitting(false);
  };

  return (
    <AuthSplitLayout title="Forgot password" subtitle="Send a reset link to your email.">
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

        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending...' : 'Send reset link'}
        </button>

        {message ? (
          <p className={`${styles.message} ${isError ? styles.error : styles.success}`}>{message}</p>
        ) : null}

        <div className={styles.row}>
          <span className={styles.message}>Remembered your password?</span>
          <Link className={styles.link} href="/auth/login">
            Back to login
          </Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
}
