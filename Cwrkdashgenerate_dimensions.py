import json
import sys

# Read the JSON file
with open(r'C:\wrk\dash\excel_extract_sampled.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Currency mapping for all 25 countries
CURRENCY_MAP = {
    'AT': 'EUR', 'BE': 'EUR', 'CH': 'CHF', 'CZ': 'CZK', 'DE': 'EUR',
    'DK': 'DKK', 'ES': 'EUR', 'FI': 'EUR', 'FR': 'EUR', 'GB': 'GBP',
    'IE': 'EUR', 'IT': 'EUR', 'LU': 'EUR', 'NL': 'EUR', 'NO': 'NOK',
    'PL': 'PLN', 'PT': 'EUR', 'RO': 'RON', 'SE': 'SEK', 'SI': 'EUR',
    'SK': 'EUR', 'BG': 'BGN', 'HR': 'EUR', 'HU': 'HUF', 'RS': 'RSD'
}

def escape_string(s):
    """Escape string for TypeScript"""
    return s.replace('\', '\\').replace("'", "\'")

# Start building the TypeScript file
output = []
output.append('// AUTO-GENERATED FILE - DO NOT EDIT MANUALLY')
output.append('// Generated from excel_extract_sampled.json')
output.append('')
output.append('import { Country, Customer, Product } from \'../../types\';')
output.append('')

# Generate countries array
output.append('export const countries: Country[] = [')
for country_code in data['countries']:
    currency = CURRENCY_MAP.get(country_code, 'EUR')
    output.append(f'  {{ code: \'{country_code}\', currency: \'{currency}\' }},')
output.append('];')
output.append('')

# Generate customers array
output.append('export const customers: Customer[] = [')
for customer in data['customers']:
    name = escape_string(customer['name'])
    country = customer['country']
    output.append(f'  {{ name: \'{name}\', country: \'{country}\' }},')
output.append('];')
output.append('')

# Generate products array
output.append('export const products: Product[] = [')
for product in data['products']:
    bu = escape_string(product['businessUnit'])
    mp = escape_string(product['mainProduct'])
    sp = escape_string(product['subProduct'])
    pi = escape_string(product['productItem'])
    
    output.append(f'  {{')
    output.append(f'    businessUnit: \'{bu}\',')
    output.append(f'    mainProduct: \'{mp}\',')
    output.append(f'    subProduct: \'{sp}\',')
    output.append(f'    productItem: \'{pi}\'')
    output.append(f'  }},')
output.append('];')

# Write to file
output_path = r'C:\wrk\dash\revenue-dashboard-v2-diagnostic\frontend\src\mocks\data\dimensions.ts'
with open(output_path, 'w', encoding='utf-8') as f:
    f.write('\n'.join(output))

file_size = len('\n'.join(output))
print(f'Successfully generated dimensions.ts')
print(f'File size: {file_size:,} bytes ({file_size/1024:.1f} KB)')
print(f'Countries: {len(data["countries"])}')
print(f'Customers: {len(data["customers"])}')
print(f'Products: {len(data["products"])}')
