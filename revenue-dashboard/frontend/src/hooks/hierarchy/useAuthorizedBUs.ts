import { useMemo } from 'react';

/**
 * Keycloak Authorization Hook (Mock Implementation)
 *
 * TODO: Replace with real Keycloak integration when backend is ready
 *
 * Expected Keycloak token structure:
 * {
 *   resource_access: {
 *     'dashboard-app': {
 *       roles: ['bu:enterprise', 'bu:smb', 'division:north-america']
 *     }
 *   }
 * }
 *
 * Future implementation:
 * ```tsx
 * import { useKeycloak } from '@react-keycloak/web';
 *
 * const { keycloak } = useKeycloak();
 * const roles = keycloak.tokenParsed?.resource_access?.['dashboard-app']?.roles || [];
 * return {
 *   allowedBUs: roles.filter(r => r.startsWith('bu:')).map(r => r.replace('bu:', '')),
 *   allowedDivisions: roles.filter(r => r.startsWith('division:')).map(r => r.replace('division:', ''))
 * };
 * ```
 */

export interface BUPermissions {
    allowedBUs: string[];
    allowedDivisions: string[];
}

export const useAuthorizedBUs = (): BUPermissions => {
    // MOCK: Return empty arrays = show all BUs (no restrictions)
    return useMemo(() => ({
        allowedBUs: [],
        allowedDivisions: []
    }), []);
};

/**
 * Filter BUs by Keycloak permissions
 *
 * @param allBUs - All available business units
 * @param permissions - User's Keycloak permissions
 * @returns Filtered list of authorized BUs
 */
export const filterBUsByPermissions = (
    allBUs: any[],
    permissions: BUPermissions
): any[] => {
    // If no restrictions (empty arrays), show all BUs
    if (permissions.allowedBUs.length === 0 && permissions.allowedDivisions.length === 0) {
        return allBUs;
    }

    // Filter by allowed BUs or divisions
    return allBUs.filter(bu =>
        permissions.allowedBUs.includes(bu.id) ||
        permissions.allowedDivisions.includes(bu.division)
    );
};
