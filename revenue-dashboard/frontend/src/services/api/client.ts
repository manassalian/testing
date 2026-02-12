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
 * Fetch wrapper with error handling
 * (For when we switch to real APIs)
 */
export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const token = localStorage.getItem('auth_token');

  try {
    const response = await fetch(`${apiConfig.baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new ApiError(
        `API request failed: ${response.statusText}`,
        response.status,
        endpoint
      );
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Network error: ${error}`, undefined, endpoint);
  }
}
