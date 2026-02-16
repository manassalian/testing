/**
 * API Test Helpers
 *
 * Utilities for intercepting and validating API calls
 */

import { Page, expect } from '@playwright/test';

/**
 * API endpoint definitions
 */
export const API_ENDPOINTS = {
  // Revenue endpoints
  REVENUE_OVERALL: '/api/v1/subscription_revenue/metrics',
  REVENUE_BU: '/api/v1/subscription_revenue/metrics',

  // Support endpoints
  SUPPORT_METRICS: '/api/v1/support_case/metrics',
  SUPPORT_VOLUME: '/api/v1/support_case/volume',

  // Churn endpoints
  CHURN_RATE: '/api/v1/churn_analysis/metrics',
  CHURN_DISTRIBUTION: '/api/v1/churn_analysis/distribution',

  // Geographic endpoints
  GEOGRAPHIC_REVENUE: '/api/v1/subscription_revenue/geographic',
} as const;

/**
 * Wait for specific API call to complete
 */
export async function waitForApiCall(
  page: Page,
  endpoint: string,
  options: {
    method?: 'GET' | 'POST';
    timeout?: number;
    validateParams?: (params: URLSearchParams) => boolean;
  } = {}
) {
  const { method = 'POST', timeout = 30000, validateParams } = options;

  return page.waitForResponse(
    (response) => {
      const url = new URL(response.url());
      const matchesEndpoint = url.pathname === endpoint;
      const matchesMethod = response.request().method() === method;

      if (!matchesEndpoint || !matchesMethod) return false;

      // Validate query parameters if provided
      if (validateParams) {
        const params = url.searchParams;
        return validateParams(params);
      }

      return true;
    },
    { timeout }
  );
}

/**
 * Intercept all API calls for a specific endpoint
 */
export async function interceptApiCalls(page: Page, endpoint: string) {
  const calls: Array<{
    url: string;
    params: URLSearchParams;
    body: any;
    timestamp: Date;
  }> = [];

  await page.route(`**${endpoint}`, async (route) => {
    const request = route.request();
    const url = new URL(request.url());

    calls.push({
      url: request.url(),
      params: url.searchParams,
      body: request.postDataJSON?.(),
      timestamp: new Date(),
    });

    // Continue with the request
    await route.continue();
  });

  return calls;
}

/**
 * Verify API call includes date filter
 */
export function verifyDateFilter(
  params: URLSearchParams | any,
  filterType: 'revenue' | 'support' = 'revenue'
) {
  if (filterType === 'revenue') {
    const filters = params.get?.('filters') || params.filters;
    if (typeof filters === 'string') {
      const parsed = JSON.parse(filters);
      expect(parsed).toHaveProperty('date_key');
      expect(Array.isArray(parsed.date_key)).toBe(true);
      expect(parsed.date_key).toHaveLength(2);
      return parsed.date_key;
    } else if (filters && typeof filters === 'object') {
      expect(filters).toHaveProperty('date_key');
      expect(Array.isArray(filters.date_key)).toBe(true);
      expect(filters.date_key).toHaveLength(2);
      return filters.date_key;
    }
  } else {
    const filters = params.get?.('filters') || params.filters;
    if (typeof filters === 'string') {
      const parsed = JSON.parse(filters);
      expect(parsed).toHaveProperty('Opened_YYYYMM');
      expect(Array.isArray(parsed.Opened_YYYYMM)).toBe(true);
      expect(parsed.Opened_YYYYMM).toHaveLength(2);
      return parsed.Opened_YYYYMM;
    } else if (filters && typeof filters === 'object') {
      expect(filters).toHaveProperty('Opened_YYYYMM');
      expect(Array.isArray(filters.Opened_YYYYMM)).toBe(true);
      expect(filters.Opened_YYYYMM).toHaveLength(2);
      return filters.Opened_YYYYMM;
    }
  }

  throw new Error('Date filter not found or invalid format');
}

/**
 * Wait for multiple API calls to complete
 */
export async function waitForMultipleApiCalls(
  page: Page,
  endpoints: string[],
  timeout = 30000
) {
  const startTime = Date.now();
  const promises = endpoints.map(endpoint =>
    waitForApiCall(page, endpoint, { timeout })
  );

  try {
    await Promise.all(promises);
    const duration = Date.now() - startTime;
    console.log(`✅ All ${endpoints.length} API calls completed in ${duration}ms`);
  } catch (error) {
    const elapsed = Date.now() - startTime;
    console.error(`❌ API calls timeout after ${elapsed}ms`);
    throw error;
  }
}

/**
 * Get network activity for debugging
 */
export async function captureNetworkActivity(page: Page) {
  const requests: Array<{
    url: string;
    method: string;
    timestamp: Date;
    status?: number;
  }> = [];

  page.on('request', request => {
    requests.push({
      url: request.url(),
      method: request.method(),
      timestamp: new Date(),
    });
  });

  page.on('response', response => {
    const req = requests.find(r => r.url === response.url() && !r.status);
    if (req) {
      req.status = response.status();
    }
  });

  return requests;
}

/**
 * Check for console errors
 */
export function setupConsoleErrorTracking(page: Page) {
  const errors: string[] = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });

  return errors;
}
