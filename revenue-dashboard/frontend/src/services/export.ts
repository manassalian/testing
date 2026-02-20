/**
 * Export Service
 * API functions for data export
 */

import { apiConfig, ApiError } from './api/client';

/**
* Export tabular data as CSV file
 * 
 * POST /api/v1/export/export_table
 * 
 * Generates a CSV file from the provided JSON data and returns it as a downloadable file.
 * 
 * @param data - Data to export (dictionary or list of dictionaries)
 * @param fileName - Name of the output CSV file (e.g., "report.csv")
 * @param randomStr - Optional identifier for tracking/logging
 * @returns Promise<Blob> - CSV file blob
 * 
 * @example
 * ```typescript
 * const csvBlob = await exportToCSV(
 *   [
 *     { name: 'John', age: 30 },
 *     { name: 'Jane', age: 25 }
 *   ],
 *   'users.csv'
 * );
 * // Create download link
 * const url = URL.createObjectURL(csvBlob);
 * const a = document.createElement('a');
 * a.href = url;
 * a.download = 'users.csv';
 * a.click();
 * URL.revokeObjectURL(url);
 * ```
 */
export async function exportTableData(
  data: Record<string, any>[] | Record<string, any>,
  fileName: string,
  randomStr?: string
): Promise<Blob> {
  console.log('[exportTableData] Exporting data:', { fileName, recordCount: Array.isArray(data) ? data.length : 1 });

  try {
    const token = localStorage.getItem('auth_token');

    const url = `${apiConfig.baseUrl}/export/export_table`;
    console.log('[exportTableData] Making request to:', url);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        data,
        file_name: fileName,
        random_str: randomStr,
      }),
    });

    console.log('[exportTableData] Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('[exportTableData] Error response:', errorText);
      throw new ApiError(
        `Export failed: ${response.statusText}`,
        response.status,
        '/export/export_table'
      );
    }

    const blob = await response.blob();
    console.log('[exportTableData] ✅ CSV file generated:', fileName);
    return blob;
  } catch (error) {
    console.error('[exportTableData] Error:', error);
    if (error instanceof ApiError) throw error;
    throw new ApiError(`Export error: ${error}`, undefined, '/export/export_table');
  }
}
