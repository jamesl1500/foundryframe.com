import type { AuthCredentials, AuthResult, OnboardingPayload, SignupPayload } from '@/types/auth.types';
import { supabaseClient } from '@/lib/supabase/client';

const toResult = (error: { message?: string } | null, successMessage: string): AuthResult => {
  if (error) {
    return {
      success: false,
      message: error.message ?? 'Something went wrong. Please try again.',
    };
  }

  return {
    success: true,
    message: successMessage,
  };
};

export const authService = {
  async signup(payload: SignupPayload): Promise<AuthResult> {
    const { email, password, redirectTo } = payload;
    const { error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectTo,
      },
    });

    return toResult(error, 'Account created. Check your email to verify your account.');
  },

  async login(payload: AuthCredentials): Promise<AuthResult> {
    const { error } = await supabaseClient.auth.signInWithPassword(payload);
    return toResult(error, 'Welcome back.');
  },

  async forgotPassword(email: string, redirectTo: string): Promise<AuthResult> {
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo,
    });

    return toResult(error, 'Password reset email sent.');
  },

  async resetPassword(password: string): Promise<AuthResult> {
    const { error } = await supabaseClient.auth.updateUser({
      password,
    });

    return toResult(error, 'Password has been updated.');
  },

  async completeOnboarding(payload: OnboardingPayload): Promise<AuthResult> {
    const { userId, username, fullName, bio, website, githubUsername } = payload;

    const { error } = await supabaseClient.from('profiles').upsert(
      {
        id: userId,
        username,
        full_name: fullName ?? null,
        bio: bio ?? null,
        website: website ?? null,
        github_username: githubUsername ?? null,
        onboarded_at: new Date().toISOString(),
      },
      {
        onConflict: 'id',
      }
    );

    return toResult(error, 'Onboarding complete.');
  },

  async logout(): Promise<AuthResult> {
    const { error } = await supabaseClient.auth.signOut();
    return toResult(error, 'Signed out successfully.');
  },
};
