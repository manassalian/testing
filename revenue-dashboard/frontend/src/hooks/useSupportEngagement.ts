export interface SupportEngagementPoint {
    month: string;
    [channel: string]: string | number;
}

export interface SupportEngagementResult {
    data: SupportEngagementPoint[];
    channels: string[];
}

/**
 * Hook: useSupportEngagement
 * Chart: SupportEngagementBar
 * TODO: Replace with real API call when backend is ready.
 */
export const useSupportEngagement = (): SupportEngagementResult => {
    return { data: [], channels: [] };
};
