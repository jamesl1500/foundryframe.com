'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useMemo, useState } from 'react';
import { AuthSplitLayout } from '@/components/auth/AuthSplitLayout';
import { supabaseClient } from '@/lib/supabase/client';
import { authService } from '@/services/auth.service';
import styles from '@/styles/auth/auth-form.module.scss';

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

    const result = await authService.signup({
      email,
      password,
      redirectTo: `${origin}/auth/login`,
    });

    setMessage(result.message);
    setIsError(!result.success);
    setIsSubmitting(false);

    if (result.success) {
      const {
        data: { session },
      } = await supabaseClient.auth.getSession();

      router.push(session ? '/onboarding' : '/auth/login');
    }
  };

  return (
    <AuthSplitLayout title="Create account" subtitle="Sign up to start building with FoundryFrame.">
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
            autoComplete="new-password"
            minLength={8}
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>

        <button className={styles.button} type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account...' : 'Sign up'}
        </button>

        {message ? (
          <p className={`${styles.message} ${isError ? styles.error : styles.success}`}>{message}</p>
        ) : null}

        <div className={styles.row}>
          <span className={styles.message}>Already have an account?</span>
          <Link className={styles.link} href="/auth/login">
            Log in
          </Link>
        </div>
      </form>
    </AuthSplitLayout>
  );
}
