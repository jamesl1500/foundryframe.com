/**
 * Supabase configuration settings
 * ----
 * This file contains configuration settings for Supabase, including
 * environment variables and other constants used throughout the app.
 * 
 * @packageDocumentation
 * @module Config
 */

/**
 * Supabase URL
 * ----
 * The base URL for the Supabase instance, used for making API requests.
 * 
 * @example
 * ```ts
 * import { SUPABASE_URL } from '@/config/supabase';
 * ```
 * 
 * @constant
 */
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';

/**
 * Supabase Publishable Key
 * ----
 * The publishable key for the Supabase instance, used for making API requests.
 * 
 * @example
 * ```ts
 * import { SUPABASE_PUBLISHABLE_KEY } from '@/config/supabase';
 * ```
 * 
 * @constant
 */
export const SUPABASE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';