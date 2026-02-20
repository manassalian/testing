/**
 * API Client Configuration
 *
 * Environment variable USE_MOCK_DATA controls whether to use demo data
 * or make real API calls. Default is true (use mocks) for MVP.
 */

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_DATA !== 'false';
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const apiConfig = {
  useMockData: USE_MOCK_DATA,
  baseUrl: API_BASE_URL,
  timeout: 10000,
};

// Debug logging
console.log('[API Config] USE_MOCK_DATA:', USE_MOCK_DATA);
console.log('[API Config] API_BASE_URL:', API_BASE_URL);
console.log('[API Config] VITE_USE_MOCK_DATA env:', import.meta.env.VITE_USE_MOCK_DATA);

/**
 * Simulate network delay for demo data
 */
export async function simulateDelay(ms: number = 300): Promise<void> {
  if (!apiConfig.useMockData) return;
  await new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Generic API error
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public endpoint?: string
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Fetch wrapper with error handling and authentication
 */
export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  try {
    // Get JWT token from localStorage (stored by AuthContext after Keycloak exchange)
    const token = localStorage.getItem('auth_token');

    const url = `${apiConfig.baseUrl}${endpoint}`;
    console.log('[apiFetch] Making request to:', url);
    console.log('[apiFetch] Method:', options?.method || 'GET');
    console.log('[apiFetch] Request body:', options?.body);
    console.log('[apiFetch] Token found:', !!token);
    if (token) {
      console.log('[apiFetch] Token preview:', token.substring(0, 30) + '...');
    } else {
      console.warn('[apiFetch] ⚠️ NO TOKEN FOUND - Request will fail with 401');
    }

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options?.headers,
      },
    });

    console.log('[apiFetch] Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[apiFetch] Error response:', errorText);
      throw new ApiError(
        `API request failed: ${response.statusText}`,
        response.status,
        endpoint
      );
    }

    const data = await response.json();
    console.log('[apiFetch] Response data:', data);
    return data;
  } catch (error) {
    console.error('[apiFetch] Error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Network error: ${error}`, undefined, endpoint);
  }
}

/**
 * Fetch wrapper for blob responses (e.g., CSV exports, file downloads)
 * Similar to apiFetch but returns a Blob instead of JSON
 */
export async function apiFetchBlob(
  endpoint: string,
  options?: RequestInit
): Promise<Blob> {
  try {
    // Get JWT token from localStorage (stored by AuthContext after Keycloak exchange)
    const token = localStorage.getItem('auth_token');

    const url = `${apiConfig.baseUrl}${endpoint}`;
    console.log('[apiFetchBlob] Making request to:', url);
    console.log('[apiFetchBlob] Method:', options?.method || 'GET');
    console.log('[apiFetchBlob] Request body:', options?.body);
    console.log('[apiFetchBlob] Token found:', !!token);
    if (token) {
      console.log('[apiFetchBlob] Token preview:', token.substring(0, 30) + '...');
    } else {
      console.warn('[apiFetchBlob] ⚠️ NO TOKEN FOUND - Request will fail with 401');
    }

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options?.headers,
      },
    });

    console.log('[apiFetchBlob] Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[apiFetchBlob] Error response:', errorText);
      throw new ApiError(
        `API request failed: ${response.statusText}`,
        response.status,
        endpoint
      );
    }

    const blob = await response.blob();
    console.log('[apiFetchBlob] Blob received, size:', blob.size, 'bytes');
    return blob;
  } catch (error) {
    console.error('[apiFetchBlob] Error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Network error: ${error}`, undefined, endpoint);
  }
}
