'use client';

import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import { authService } from '@/services/auth.service';
import { supabaseClient } from '@/lib/supabase/client';
import formStyles from '@/styles/auth/auth-form.module.scss';
import styles from '@/styles/auth/onboarding.module.scss';

export default function OnboardingPage() {
  const router = useRouter();
  const [userId, setUserId] = useState('');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');
  const [githubUsername, setGithubUsername] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
      } = await supabaseClient.auth.getUser();

      if (!user) {
        router.replace('/auth/login');
        return;
      }

      const { data: profile } = await supabaseClient
        .from('profiles')
        .select('onboarded_at')
        .eq('id', user.id)
        .maybeSingle();

      if (profile?.onboarded_at) {
        router.replace('/dashboard');
        return;
      }

      setUserId(user.id);
    };

    void loadUser();
  }, [router]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!userId) {
      setIsError(true);
      setMessage('You must be logged in to continue.');
      return;
    }

    setIsSubmitting(true);
    const result = await authService.completeOnboarding({
      userId,
      username,
      fullName,
      bio,
      website,
      githubUsername,
    });

    setMessage(result.message);
    setIsError(!result.success);
    setIsSubmitting(false);

    if (result.success) {
      router.push('/dashboard');
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>Complete onboarding</h1>
        <p className={styles.subtitle}>Set up your profile to finish account setup.</p>

        <form className={formStyles.form} onSubmit={handleSubmit}>
          <div className={styles.grid}>
            <div className={formStyles.field}>
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                required
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>

            <div className={formStyles.field}>
              <label htmlFor="full-name">Full name</label>
              <input
                id="full-name"
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
              />
            </div>

            <div className={formStyles.field}>
              <label htmlFor="website">Website</label>
              <input
                id="website"
                type="url"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            <div className={formStyles.field}>
              <label htmlFor="github">GitHub username</label>
              <input
                id="github"
                type="text"
                value={githubUsername}
                onChange={(event) => setGithubUsername(event.target.value)}
              />
            </div>

            <div className={`${formStyles.field} ${styles.full}`}>
              <label htmlFor="bio">Bio</label>
              <textarea id="bio" value={bio} onChange={(event) => setBio(event.target.value)} />
            </div>
          </div>

          <button className={formStyles.button} type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving profile...' : 'Finish onboarding'}
          </button>

          {message ? (
            <p className={`${formStyles.message} ${isError ? formStyles.error : formStyles.success}`}>
              {message}
            </p>
          ) : null}
        </form>
      </div>
    </div>
  );
}
