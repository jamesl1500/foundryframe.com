'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';
import { authService } from '@/services/auth.service';
import styles from '@/styles/auth/auth-form.module.scss';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (password !== confirmPassword) {
      setIsError(true);
      setMessage('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    const result = await authService.resetPassword(password);

    setMessage(result.message);
    setIsError(!result.success);
    setIsSubmitting(false);

    if (result.success) {
      router.push('/auth/login');
    }
  };

  return (
    <AuthSplitLayout title="Reset password" subtitle="Choose a new password for your account.">
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label htmlFor="password">New password</label>
          <input
            id="password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="confirm-password">Confirm password</label>
          <input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
          />
        </div>

        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Updating...' : 'Update password'}
        </button>

        {message ? (
          <p className={`${styles.message} ${isError ? styles.error : styles.success}`}>{message}</p>
        ) : null}

        <div className={styles.row}>
          <span className={styles.message}>Need to log in instead?</span>
          <Link className={styles.link} href="/auth/login">
            Back to login
          </Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
}
