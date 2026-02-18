import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export interface OnboardedGuardSuccess {
  ok: true;
  userId: string;
}

export interface OnboardedGuardFailure {
  ok: false;
  response: NextResponse;
}

export type OnboardedGuardResult = OnboardedGuardSuccess | OnboardedGuardFailure;

export async function requireOnboardedUser(): Promise<OnboardedGuardResult> {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    };
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('onboarded_at')
    .eq('id', user.id)
    .maybeSingle();

  if (profileError) {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Failed to validate onboarding status' }, { status: 500 }),
    };
  }

  if (!profile?.onboarded_at) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Forbidden: complete onboarding before accessing this resource.' },
        { status: 403 }
      ),
    };
  }

  return {
    ok: true,
    userId: user.id,
  };
}
