/**
 * Authentication Service
 * API functions for user authentication and token management
 * 
 * Endpoints:
 * - POST /api/v1/auth/token - Authenticate via Keycloak SSO
 * - POST /api/v1/user/login - Standard login with credentials
 */

import { apiFetch } from './api/client';
import type {
  AuthTokenResponse,
  LoginRequest,
} from './types/api';

/**
 * Authenticate user via Keycloak SSO and get access token
 * 
 * POST /api/v1/auth/token
 * 
 * This endpoint validates the user's SSO credentials provided by Keycloak.
 * If the user doesn't exist in the local database, it automatically registers them.
 * 
 * @returns Promise<AuthTokenResponse> - Access token and BU/Division mapping
 * 
 * @example
 * ```typescript
 * const response = await authenticateWithKeycloak();
 * console.log(response.access_token);
 * console.log(response.bu_id);
 * ```
 */
export async function authenticateWithKeycloak(): Promise<AuthTokenResponse> {
  return apiFetch<AuthTokenResponse>('/api/v1/auth/token', {
    method: 'POST',
  });
}

/**
 * Login user with email and secret key
 * 
 * POST /api/v1/user/login
 * 
 * Authenticates a user with credentials and returns a JWT access token.
 * The token is also set as an HTTP cookie.
 * 
 * @param credentials - Login credentials (username/email and secret_key)
 * @returns Promise<AuthTokenResponse> - Access token and BU/Division mapping
 * 
 * @example
 * ```typescript
 * const response = await login({
 *   username: 'user@example.com',
 *   secret_key: 'password123'
 * });
 * ```
 */
export async function login(
  credentials: LoginRequest
): Promise<AuthTokenResponse> {
  return apiFetch<AuthTokenResponse>('/api/v1/user/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}
