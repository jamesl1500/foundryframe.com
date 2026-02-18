/**
 * Application configuration settings
 * ----
 * This file contains configuration settings for the application, including
 * environment variables and other constants used throughout the app.
 * 
 * @packageDocumentation
 * @module Config
 */

/**
 * App Name
 * ----
 * The name of the application, used for display purposes.
 * 
 * @example
 * ```ts
 * import { APP_NAME } from '@/config/app';
 * ```
 * 
 * @constant
 */
export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'FoundryFrame';

/**
 * App Description
 * ----
 * The description of the application, used for display purposes.
 * 
 * @example
 * ```ts
 * import { APP_DESCRIPTION } from '@/config/app';
 * ```
 * 
 * @constant
 */
export const APP_DESCRIPTION = process.env.NEXT_PUBLIC_APP_DESCRIPTION || 'FoundryFrame is a platform for software engineers to socialize and collaborate.';

/**
 * App URL
 * ----
 * The base URL for the application, used for making API requests.
 * 
 * @example
 * ```ts
 * import { APP_URL } from '@/config/app';
 * ```
 * 
 * @constant
 */
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';