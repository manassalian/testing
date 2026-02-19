// /**
//  * Demo Product/Module Data
//  * Structure mimics what the real API will return
//  */

// export interface Product {
//   id: string;
//   name: string;
//   businessUnitId: string;
//   revenue: number;
//   customerCount: number;
//   churnRate: number;
//   adoptionRate: number;
// }

// export const DEMO_PRODUCTS: Product[] = [
//   // EG Construction Products
//   {
//     id: 'eg-construction-site',
//     name: 'EG Construction Site',
//     businessUnitId: 'bu-construction',
//     revenue: 12500000,
//     customerCount: 245,
//     churnRate: 3.2,
//     adoptionRate: 78
//   },

//   // EG Energy Products
//   {
//     id: 'eg-mestro',
//     name: 'EG Mestro',
//     businessUnitId: 'bu-energy',
//     revenue: 8200000,
//     customerCount: 156,
//     churnRate: 3.8,
//     adoptionRate: 82
//   },
//   {
//     id: 'eg-optima',
//     name: 'EG Optima',
//     businessUnitId: 'bu-energy',
//     revenue: 6500000,
//     customerCount: 128,
//     churnRate: 4.2,
//     adoptionRate: 75
//   },
//   {
//     id: 'enerkey',
//     name: 'EnerKey',
//     businessUnitId: 'bu-energy',
//     revenue: 5100000,
//     customerCount: 98,
//     churnRate: 3.9,
//     adoptionRate: 80
//   },
//   {
//     id: 'enerkey-invoicing',
//     name: 'EnerKey Invoicing Services',
//     businessUnitId: 'bu-energy',
//     revenue: 3200000,
//     customerCount: 67,
//     churnRate: 4.5,
//     adoptionRate: 71
//   },
//   {
//     id: 'omega',
//     name: 'Omega',
//     businessUnitId: 'bu-energy',
//     revenue: 2800000,
//     customerCount: 45,
//     churnRate: 5.1,
//     adoptionRate: 68
//   },
//   {
//     id: 'optima-v2',
//     name: 'Optima',
//     businessUnitId: 'bu-energy',
//     revenue: 1900000,
//     customerCount: 34,
//     churnRate: 4.8,
//     adoptionRate: 73
//   },
//   {
//     id: 'energy-other',
//     name: 'Other',
//     businessUnitId: 'bu-energy',
//     revenue: 700000,
//     customerCount: 18,
//     churnRate: 6.2,
//     adoptionRate: 62
//   },

//   // EG Healthcare Products
//   {
//     id: 'checkware',
//     name: 'CheckWare',
//     businessUnitId: 'bu-healthcare',
//     revenue: 8900000,
//     customerCount: 234,
//     churnRate: 2.4,
//     adoptionRate: 88
//   },
//   {
//     id: 'cliniccare-web',
//     name: 'ClinicCare Web',
//     businessUnitId: 'bu-healthcare',
//     revenue: 7200000,
//     customerCount: 189,
//     churnRate: 2.8,
//     adoptionRate: 85
//   },
//   {
//     id: 'cliniccare-win',
//     name: 'ClinicCare Windows',
//     businessUnitId: 'bu-healthcare',
//     revenue: 6100000,
//     customerCount: 167,
//     churnRate: 3.1,
//     adoptionRate: 82
//   },
//   {
//     id: 'eg-clinea',
//     name: 'EG Clinea',
//     businessUnitId: 'bu-healthcare',
//     revenue: 5400000,
//     customerCount: 143,
//     churnRate: 2.6,
//     adoptionRate: 86
//   },
//   {
//     id: 'eg-dental',
//     name: 'EG Dental',
//     businessUnitId: 'bu-healthcare',
//     revenue: 4800000,
//     customerCount: 128,
//     churnRate: 2.9,
//     adoptionRate: 84
//   },
//   {
//     id: 'eg-dental-legacy',
//     name: 'EG Dental - Legacy',
//     businessUnitId: 'bu-healthcare',
//     revenue: 3200000,
//     customerCount: 98,
//     churnRate: 4.2,
//     adoptionRate: 71
//   },
//   {
//     id: 'eg-health-special',
//     name: 'EG Healthcare specialløsninger',
//     businessUnitId: 'bu-healthcare',
//     revenue: 2900000,
//     customerCount: 76,
//     churnRate: 3.3,
//     adoptionRate: 79
//   },
//   {
//     id: 'eg-laegevagt',
//     name: 'EG Lægevagt',
//     businessUnitId: 'bu-healthcare',
//     revenue: 2400000,
//     customerCount: 54,
//     churnRate: 3.0,
//     adoptionRate: 81
//   },
//   {
//     id: 'eg-winplc',
//     name: 'EG WinPLC',
//     businessUnitId: 'bu-healthcare',
//     revenue: 1800000,
//     customerCount: 43,
//     churnRate: 3.5,
//     adoptionRate: 77
//   },
//   {
//     id: 'infodoc',
//     name: 'Infodoc',
//     businessUnitId: 'bu-healthcare',
//     revenue: 1200000,
//     customerCount: 32,
//     churnRate: 2.7,
//     adoptionRate: 83
//   },
//   {
//     id: 'ps360',
//     name: 'PS360',
//     businessUnitId: 'bu-healthcare',
//     revenue: 900000,
//     customerCount: 24,
//     churnRate: 3.8,
//     adoptionRate: 75
//   },
//   {
//     id: 'systemx',
//     name: 'SystemX',
//     businessUnitId: 'bu-healthcare',
//     revenue: 800000,
//     customerCount: 19,
//     churnRate: 4.1,
//     adoptionRate: 72
//   },

//   // Facility Management Products
//   {
//     id: 'eg-fore',
//     name: 'EG Fore',
//     businessUnitId: 'bu-fm',
//     revenue: 6200000,
//     customerCount: 124,
//     churnRate: 4.8,
//     adoptionRate: 76
//   },
//   {
//     id: 'eg-optimaze',
//     name: 'EG Optimaze',
//     businessUnitId: 'bu-fm',
//     revenue: 4800000,
//     customerCount: 98,
//     churnRate: 5.1,
//     adoptionRate: 73
//   },
//   {
//     id: 'eg-servicebook',
//     name: 'EG ServiceBook',
//     businessUnitId: 'bu-fm',
//     revenue: 3100000,
//     customerCount: 67,
//     churnRate: 5.4,
//     adoptionRate: 71
//   },
//   {
//     id: 'eg-worksense',
//     name: 'EG Worksense',
//     businessUnitId: 'bu-fm',
//     revenue: 2400000,
//     customerCount: 54,
//     churnRate: 5.9,
//     adoptionRate: 68
//   },
//   {
//     id: 'mainmanager',
//     name: 'MainManager',
//     businessUnitId: 'bu-fm',
//     revenue: 1800000,
//     customerCount: 38,
//     churnRate: 6.2,
//     adoptionRate: 65
//   },
//   {
//     id: 'lydia',
//     name: 'LYDIA',
//     businessUnitId: 'bu-fm',
//     revenue: 600000,
//     customerCount: 12,
//     churnRate: 7.1,
//     adoptionRate: 58
//   }
// ];

// // Helper function to get products by BU
// export function getProductsByBusinessUnit(buId: string): Product[] {
//   return DEMO_PRODUCTS.filter(p => p.businessUnitId === buId);
// }
