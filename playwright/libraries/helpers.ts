import { Page } from '@playwright/test';
import { CONSTANTS } from '../test_data/constants';

//YOU CAN DELETE THIS FUNCTION SINCE ITS NOT NEEDED ANYMORE (YOU HAVE CUCUMBER BACKGROUND)
/*export async function loginOnly(page: Page) {
  const login = new LoginPage(page);
  await login.login(USERS.valid.email, USERS.valid.password);
  return { login };
}*/

//YOU CAN DELETE THIS FUNCTION SINCE ITS NOT NEEDED ANYMORE (YOU HAVE CUCUMBER BACKGROUND)
/*export async function loginAndOpenWizard(page: Page) {
//  const login = new LoginPage(page);
//  await login.login(USERS.valid.email, USERS.valid.password);

  // Click "Create Unit" button to open wizard
  // This could be improved by adding a method to DashboardPage
//  await page.getByRole('button', { name: /create unit/i }).click();

//  const wizard = new UnitCreationWizardPage(page);
//  
//  return { login, wizard };
//}*/

export function todayAsString(): string {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

/**
 * Get date string offset by a number of days from today
 * @param daysOffset - Number of days to add (positive) or subtract (negative)
 * @returns Date string in DD.MM.YYYY format
 */
export function getDateOffset(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

/**
 * Format a Date object to DD.MM.YYYY string
 * @param date - Date object to format
 * @returns Formatted date string
 */
export function formatDateToDDMMYYYY(date: Date): string {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
}

/**
 * Parse DD.MM.YYYY string to Date object
 * @param dateString - Date string in DD.MM.YYYY format
 * @returns Date object
 */
export function parseDDMMYYYY(dateString: string): Date {
  const [day, month, year] = dateString.split('.').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Generate a unique timestamp-based identifier
 * @param prefix - Optional prefix for the identifier
 * @returns Unique identifier string
 */
export function generateUniqueId(prefix: string = ''): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 9);
  return prefix ? `${prefix}_${timestamp}_${random}` : `${timestamp}_${random}`;
}

/**
 * Generate random string of specified length
 * @param length - Length of the string to generate
 * @returns Random string
 */
export function generateRandomString(length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Generate random email address
 * @param domain - Email domain (default: 'test.com')
 * @returns Random email address
 */
export function generateRandomEmail(domain: string = 'test.com'): string {
  const username = generateRandomString(10).toLowerCase();
  return `${username}@${domain}`;
}

/**
 * Generate random number within range
 * @param min - Minimum value (inclusive)
 * @param max - Maximum value (inclusive)
 * @returns Random number
 */
export function getRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Format currency amount to German format (e.g., "1.234,56")
 * @param amount - Amount to format
 * @returns Formatted currency string
 */
export function formatCurrencyDE(amount: number): string {
  return new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}

/**
 * Parse German currency format to number
 * @param currencyString - Currency string in German format (e.g., "1.234,56")
 * @returns Parsed number
 */
export function parseCurrencyDE(currencyString: string): number {
  // Remove thousands separator (.) and replace decimal separator (,) with .
  const normalized = currencyString.replace(/\./g, '').replace(',', '.');
  return parseFloat(normalized);
}

/**
 * Wait for a specified number of milliseconds
 * @param ms - Milliseconds to wait
 * @returns Promise that resolves after the specified time
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Retry a function until it succeeds or max attempts reached
 * @param fn - Function to retry
 * @param maxAttempts - Maximum number of attempts (default from CONSTANTS)
 * @param delayMs - Delay between attempts in milliseconds (default from CONSTANTS)
 * @returns Result of the function
 */
export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = CONSTANTS.RETRY.MAX_ATTEMPTS,
  delayMs: number = CONSTANTS.RETRY.DELAY
): Promise<T> {
  let lastError: Error | undefined;
  
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      if (attempt < maxAttempts) {
        await sleep(delayMs);
      }
    }
  }
  
  throw lastError || new Error('Retry failed');
}

/**
 * Sanitize string for use in file names or identifiers
 * @param str - String to sanitize
 * @returns Sanitized string
 */
export function sanitizeForFileName(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

//Helper function to fill date inputs by label, since they are not standard textboxes and require special handling
export async function fillDateByLabel(page: Page, label: string, value: string) {
  await page
    .locator('mat-form-field')
    .filter({ hasText: label })
    .locator('input')
    .fill(value);

  // trigger blur/validation
  await page.keyboard.press('Tab');
}
