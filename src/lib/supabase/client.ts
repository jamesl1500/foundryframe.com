/**
 * Supabase Client (Browser)
 * ----
 * This file contains the client-side Supabase client, used for making API requests
 * to the Supabase instance from the browser.
 * 
 * @packageDocumentation
 * @module Lib/Supabase
 */
import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/config/supabase";

/**
 * Supabase client for browser
 * ----
 * This client is used for making API requests to the Supabase instance from the browser.
 * 
 * @example
 * ```ts
 * import { supabaseClient } from '@/lib/supabase/client';
 * ```
 * 
 * @function
 */
export const supabaseClient = createBrowserClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);