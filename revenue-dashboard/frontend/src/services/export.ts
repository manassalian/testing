/**
 * Export Service
 * API functions for data export
 */

import { apiConfig, ApiError } from './api/client';

/**
 * Export table data as CSV
 * POST /export/export_table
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
