import { NextResponse, type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  const { supabase, supabaseResponse } = await updateSession(request);
  const pathname = request.nextUrl.pathname;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isAuthRoute = pathname.startsWith('/auth');
  const isOnboardingRoute = pathname.startsWith('/onboarding');
  const isDashboardRoute = pathname.startsWith('/dashboard');
  const isApiRoute = pathname.startsWith('/api');
  const isPublicApiRoute = pathname.startsWith('/api/public') || pathname === '/api/health';
  const isOnboardingApiRoute = pathname.startsWith('/api/onboarding');
  const isPublicRoute = pathname === '/' || isAuthRoute;
  const isProtectedRoute = !isPublicRoute && !isOnboardingRoute && !isApiRoute;

  if (!user && isApiRoute && !isPublicApiRoute) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!user && (isOnboardingRoute || isProtectedRoute)) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  if (!user) {
    return supabaseResponse;
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarded_at')
    .eq('id', user.id)
    .maybeSingle();

  const hasOnboarded = Boolean(profile?.onboarded_at);

  if (isApiRoute) {
    if (!hasOnboarded && !isOnboardingApiRoute && !isPublicApiRoute) {
      return NextResponse.json(
        { error: 'Forbidden: complete onboarding before accessing this resource.' },
        { status: 403 }
      );
    }

    return supabaseResponse;
  }

  if (!hasOnboarded && !isOnboardingRoute) {
    return NextResponse.redirect(new URL('/onboarding', request.url));
  }

  if (hasOnboarded && isOnboardingRoute) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (isAuthRoute) {
    return NextResponse.redirect(new URL(hasOnboarded ? '/dashboard' : '/onboarding', request.url));
  }

  if (hasOnboarded && pathname === '/') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (isDashboardRoute && !hasOnboarded) {
    return NextResponse.redirect(new URL('/onboarding', request.url));
  }

  return supabaseResponse;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
