/**
 * Server-side Supabase client
 * ----
 * This file contains the server-side Supabase client, used for making API requests
 * to the Supabase instance from the server.
 * 
 * @packageDocumentation
 * @module Lib/Supabase
 */

import { createServerClient } from "@supabase/ssr";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/config/supabase";
import { cookies } from "next/headers";

/**
 * Supabase Server Client
 * ----
 * This client is used for making API requests to the Supabase instance from the server.
 * 
 * @example
 * ```ts
 * import { supabaseServerClient } from '@/lib/supabase/server';
 * ```
 * 
 * @function
 */
export const createClient = async () => {
    const cookieStore = await cookies();

    return createServerClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY,
        {
            cookies: {
                getAll() {
                    return cookieStore.getAll();
                },
                setAll(cookiesToSet) {
                    try{
                        cookiesToSet.forEach(({name, value, options}) => {
                            cookieStore.set(name, value, options);
                        });
                    } catch (error) {
                        console.error('Error setting cookies:', error);
                    }
                }
            },
        }
    );
};
