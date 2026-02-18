/**
 * API configuration settings
 * ----
 * This file contains configuration settings for the API, including
 * environment variables and other constants used throughout the app.
 * 
 * @packageDocumentation
 * @module Config
 */

/**
 * API URL
 * ----
 * The base URL for the API, used for making API requests.
 * 
 * @example
 * ```ts
 * import { API_URL } from '@/config/api';
 * ```
 * 
 * @constant
 */
export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';
