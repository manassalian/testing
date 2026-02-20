/**
 * User Service
 * API functions for User account operations
 * 
 * Endpoints:
 * - POST /api/v1/user/login - Standard login with credentials
 * - GET /api/v1/user/get-user - Get current authenticated user
 * - PATCH /api/v1/user/update/{user_id} - Update user account (Admin only)
 * - GET /api/v1/user/get-bu/{user_email} - Get BU mapping for user
 */

import { apiFetch } from './api/client';
import type {
  AuthTokenResponse,
  LoginRequest,
  UserAccount,
  UserAccountUpdate,
  UserBUMapping,
} from './types/api';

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
 * const response = await loginUser({
 *   username: 'user@example.com',
 *   secret_key: 'password123'
 * });
 * ```
 */
export async function loginUser(
  credentials: LoginRequest
): Promise<AuthTokenResponse> {
  return apiFetch<AuthTokenResponse>('/api/v1/user/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

/**
 * Get current authenticated user details
 * 
 * GET /api/v1/user/get-user
 * 
 * Returns information about the user extracted from the authentication token.
 * 
 * @returns Promise<UserAccount> - Current user details
 * 
 * @example
 * ```typescript
 * const user = await getCurrentUser();
 * console.log(user.email, user.role);
 * ```
 */
export async function getCurrentUser(): Promise<UserAccount> {
  return apiFetch<UserAccount>('/api/v1/user/get-user');
}

/**
 * Update user account (Admin only)
 * 
 * PATCH /api/v1/user/update/{user_id}
 * 
 * Allows an administrator to update user account details.
 * 
 * @param userId - User ID to update
 * @param updates - Fields to update
 * @returns Promise<UserAccount> - Updated user account
 * 
 * @example
 * ```typescript
 * const updated = await updateUser('user-id', {
 *   role: 'admin',
 *   is_active: true
 * });
 * ```
 */
export async function updateUser(
  userId: string,
  updates: UserAccountUpdate
): Promise<UserAccount> {
  return apiFetch<UserAccount>(`/api/v1/user/update/${userId}`, {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
}

/**
 * Get Business Unit mapping for a user
 * 
 * GET /api/v1/user/get-bu/{user_email}
 * 
 * Returns the Business Unit and Division mapping associated with the user email.
 * 
 * @param userEmail - User email address
 * @returns Promise<UserBUMapping> - BU and Division mapping
 * 
 * @example
 * ```typescript
 * const mapping = await getUserBUMapping('user@example.com');
 * console.log(mapping.bu_id, mapping.div_id);
 * ```
 */
export async function getUserBUMapping(
  userEmail: string
): Promise<UserBUMapping> {
  return apiFetch<UserBUMapping>(`/api/v1/user/get-bu/${userEmail}`);
}
