/**
 * Supabase Middleware
 * ----
 * This file contains the middleware for Supabase, used for handling authentication
 * and session management.
 * 
 * @packageDocumentation
 * @module Lib/Supabase
 */
import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/config/supabase";

/**
 * Supabase middleware client
 * ----
 * This client is used for handling authentication and session management
 * in Supabase.
 * 
 * @example
 * ```ts
 * import { supabaseMiddlewareClient } from '@/lib/supabase/middleware';
 * ```
 * 
 * @function
 */
export const updateSession = async (request: NextRequest) => {
    let supabaseResponse = NextResponse.next(
        {
            request: {
                headers: request.headers,
            },
        }
    );

    const supabase = createServerClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY,
        {
            cookies: {
                getAll() {
                  return request.cookies.getAll()
                },
                setAll(cookiesToSet) {
                  cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
                  supabaseResponse = NextResponse.next({
                    request,
                  });
                  cookiesToSet.forEach(({ name, value, options }) =>
                    supabaseResponse.cookies.set(name, value, options)
                  );
                },
              },
        }
    );

    await supabase.auth.getUser();
    return { supabase, supabaseResponse };
};