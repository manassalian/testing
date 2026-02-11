/**
 * Country Name to ISO Code Mapping
 * Maps world-atlas country names to ISO 2-letter codes
 *
 * File: countryMapping.ts
 * Lines: 1-50
 */

export const countryNameToISO: Record<string, string> = {
    // Top 5 European countries
    'Norway': 'NO',
    'Finland': 'FI',
    'Denmark': 'DK',
    'Poland': 'PL',
    'Sweden': 'SE',

    // Other European countries (alphabetically)
    'Belgium': 'BE',
    'Switzerland': 'CH',
    'Germany': 'DE',
    'Estonia': 'EE',
    'Spain': 'ES',
    'France': 'FR',
    'United Kingdom': 'GB',
    'Ireland': 'IE',
    'Iceland': 'IS',
    'Italy': 'IT',
    'Lithuania': 'LT',
    'Luxembourg': 'LU',
    'Latvia': 'LV',
    'Netherlands': 'NL',
    'Romania': 'RO',
    'Slovenia': 'SI',
    'Slovakia': 'SK',
    'Austria': 'AT',
    'Czech Republic': 'CZ',
    'Croatia': 'HR',
    'Hungary': 'HU',
    'Bulgaria': 'BG',
    'Greece': 'GR',
    'Portugal': 'PT',
};

/**
 * Convert country name from world-atlas to ISO 2-letter code
 * @param name - Country name from geo.properties.name
 * @returns ISO code or null if not found
 */
export function getISOFromName(name: string): string | null {
    return countryNameToISO[name] || null;
}
