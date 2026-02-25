/**
 * Authentication Test Helpers
 *
 * Utilities for handling guest login and Keycloak authentication
 */

import { Page, expect } from '@playwright/test';

/**
 * Perform guest login
 */
export async function loginAsGuest(page: Page, timeout = 30000) {
  console.log('🔑 Attempting guest login...');

  // Navigate to landing page
  await page.goto('/', { waitUntil: 'domcontentloaded', timeout });

  // Look for guest login button
  const guestButton = page.locator('button:has-text("Guest"), button:has-text("Continue as Guest"), button:has-text("Skip")');

  // Wait for button to be visible
  await expect(guestButton).toBeVisible({ timeout });

  // Click guest login
  await guestButton.click();

  // Wait for authentication to complete
  await page.waitForFunction(
    () => {
      const stored = localStorage.getItem('guestToken') || sessionStorage.getItem('localToken');
      return !!stored;
    },
    { timeout }
  );

  console.log('✅ Guest login successful');
}

/**
 * Perform Keycloak login (when enabled)
 */
export async function loginWithKeycloak(
  page: Page,
  username: string,
  password: string,
  timeout = 30000
) {
  console.log('🔑 Attempting Keycloak login...');

  // Navigate to landing page
  await page.goto('/', { waitUntil: 'domcontentloaded', timeout });

  // Look for Keycloak login button
  const loginButton = page.locator('button:has-text("Login"), button:has-text("Sign In")');

  await expect(loginButton).toBeVisible({ timeout });

  // Click login button
  await loginButton.click();

  // Wait for Keycloak redirect
  await page.waitForURL(/.*keycloak.*/, { timeout });

  // Fill in credentials
  await page.fill('input[name="username"]', username);
  await page.fill('input[name="password"]', password);

  // Submit form
  await page.click('button[type="submit"]');

  // Wait for redirect back to app
  await page.waitForURL(/^((?!keycloak).)*$/, { timeout });

  // Wait for token to be stored
  await page.waitForFunction(
    () => {
      const token = localStorage.getItem('token') || sessionStorage.getItem('token');
      return !!token;
    },
    { timeout }
  );

  console.log('✅ Keycloak login successful');
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated(page: Page): Promise<boolean> {
  return page.evaluate(() => {
    const guestToken = localStorage.getItem('guestToken');
    const localToken = sessionStorage.getItem('localToken');
    const keycloakToken = localStorage.getItem('token');

    return !!(guestToken || localToken || keycloakToken);
  });
}

/**
 * Wait for authentication state
 */
export async function waitForAuthState(
  page: Page,
  authenticated: boolean,
  timeout = 30000
) {
  await page.waitForFunction(
    (expectedAuth) => {
      const guestToken = localStorage.getItem('guestToken');
      const localToken = sessionStorage.getItem('localToken');
      const keycloakToken = localStorage.getItem('token');
      const isAuth = !!(guestToken || localToken || keycloakToken);

      return isAuth === expectedAuth;
    },
    authenticated,
    { timeout }
  );
}

/**
 * Get stored authentication token
 */
export async function getAuthToken(page: Page): Promise<string | null> {
  return page.evaluate(() => {
    return (
      localStorage.getItem('guestToken') ||
      sessionStorage.getItem('localToken') ||
      localStorage.getItem('token')
    );
  });
}

/**
 * Clear authentication
 */
export async function logout(page: Page) {
  await page.evaluate(() => {
    localStorage.removeItem('guestToken');
    sessionStorage.removeItem('localToken');
    localStorage.removeItem('token');
  });

  console.log('🔓 Logged out successfully');
}

/**
 * Wait for token exchange to complete
 */
export async function waitForTokenExchange(page: Page, timeout = 10000) {
  const startTime = Date.now();

  await page.waitForFunction(
    () => {
      // Check if React Query is ready
      const queryClient = (window as any).__REACT_QUERY_DEVTOOLS__;
      if (!queryClient) return false;

      // Check if queries have started executing
      const queries = queryClient?.getQueryCache?.()?.getAll?.() || [];
      return queries.length > 0;
    },
    { timeout }
  );

  const duration = Date.now() - startTime;
  console.log(`✅ Token exchange completed in ${duration}ms`);
}
