/**
 * Admin Service
 * API functions for Admin operations
 * 
 * Endpoints:
 * - POST /api/v1/admin/register - Register a new user (Admin only)
 */

import { apiFetch } from './api/client';
import type {
  UserAccountCreate,
} from './types/api';

/**
 * Register a new user account (Admin only)
 * 
 * POST /api/v1/admin/register
 * 
 * Creates a new user in the system. Requires a valid authorization token.
 * 
 * @param userData - User account creation data
 * @param adminToken - Admin authorization token (Bearer token)
 * @returns Promise<{ status: number; message: string }> - Registration result
 * 
 * @example
 * ```typescript
 * const result = await registerUser({
 *   email: 'newuser@example.com',
 *   secret_key: 'password123',
 *   role: 'user',
 *   is_active: true
 * }, 'admin-token');
 * ```
 */
export async function registerUser(
  userData: UserAccountCreate,
  adminToken: string
): Promise<{ status: number; message: string }> {
  return apiFetch<{ status: number; message: string }>('/api/v1/admin/register', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${adminToken}`,
    },
    body: JSON.stringify(userData),
  });
}
