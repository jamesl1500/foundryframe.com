/**
 * API Library used with Axios
 * ----
 * This file contains the API library for the application, used for making
 * API requests and handling responses.
 * 
 * @packageDocumentation
 * @module Lib/API
 */
import axios from "axios";

/**
 * Create an Axios instance with default settings
 * ----
 * This instance is used for making API requests with default settings.
 * 
 * @example
 * ```ts
 * import { api } from '@/lib/api';
 * ```
 * 
 * @function
 */
export const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
});
