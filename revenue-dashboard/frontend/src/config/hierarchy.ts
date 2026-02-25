export const HIERARCHY_DATA = [
    {
        id: 'bu-construction',
        name: 'EG Construction',
        products: [
            { id: 'eg-construction-site', name: 'EG Construction Site' }
        ]
    },
    {
        id: 'bu-energy',
        name: 'EG Energy Management Systems',
        products: [
            { id: 'eg-mestro', name: 'EG Mestro' },
            { id: 'eg-optima', name: 'EG Optima' },
            { id: 'enerkey', name: 'EnerKey' },
            { id: 'enerkey-invoicing', name: 'EnerKey Invoicing Services' },
            { id: 'omega', name: 'Omega' },
            { id: 'optima-v2', name: 'Optima' },
            { id: 'energy-other', name: 'Other' },
            { id: 'energy-unknown', name: 'Unknown' }
        ]
    },
    {
        id: 'bu-healthcare',
        name: 'EG Healthcare',
        products: [
            { id: 'checkware', name: 'CheckWare' },
            { id: 'cliniccare-web', name: 'ClinicCare Web' },
            { id: 'cliniccare-win', name: 'ClinicCare Windows' },
            { id: 'eg-clinea', name: 'EG Clinea' },
            { id: 'eg-dental', name: 'EG Dental' },
            { id: 'eg-dental-legacy', name: 'EG Dental - Legacy' },
            { id: 'eg-health-special', name: 'EG Healthcare specialløsninger' },
            { id: 'eg-laegevagt', name: 'EG Lægevagt' },
            { id: 'eg-winplc', name: 'EG WinPLC' },
            { id: 'global-items', name: 'Global Items' },
            { id: 'hano', name: 'Hano' },
            { id: 'hardware', name: 'Hardware' },
            { id: 'infodoc', name: 'Infodoc' },
            { id: 'infodoc-onprem', name: 'Infodoc OnPrem' },
            { id: 'microsoft', name: 'Microsoft' },
            { id: 'health-other', name: 'Other' },
            { id: 'ps360', name: 'PS360' },
            { id: 'systemx', name: 'SystemX' },
            { id: 'health-unknown', name: 'Unknown' }
        ]
    },
    {
        id: 'bu-fm',
        name: 'Facility Management',
        products: [
            { id: 'eg-fore', name: 'EG Fore' },
            { id: 'eg-optimaze', name: 'EG Optimaze' },
            { id: 'eg-servicebook', name: 'EG ServiceBook' },
            { id: 'eg-worksense', name: 'EG Worksense' },
            { id: 'facilit-fdvu', name: 'Facilit FDVU' },
            { id: 'lydia', name: 'LYDIA' },
            { id: 'mainmanager', name: 'MainManager' },
            { id: 'fm-other', name: 'Other' },
            { id: 'uni-eiendom', name: 'Uni Eiendom' },
            { id: 'fm-unknown', name: 'Unknown' }
        ]
    }
];

/**
 * Helper function to convert BU ID to BU Name for data filtering
 * @param buId - The BU ID (e.g., 'bu-healthcare')
 * @returns The BU name (e.g., 'EG Healthcare') or null if not found
 */
export function getBUNameFromId(buId: string | null | undefined): string | null {
    if (!buId) return null;
    const bu = HIERARCHY_DATA.find(b => b.id === buId);
    return bu ? bu.name : null;
}

/**
 * Helper function to get product name from product ID
 */
export function getProductNameFromId(productId: string | null | undefined): string | null {
    if (!productId) return null;
    for (const bu of HIERARCHY_DATA) {
        const product = bu.products.find(p => p.id === productId);
        if (product) return product.name;
    }
    return null;
}
