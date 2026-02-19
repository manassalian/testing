/**
 * Support Case Mapper
 * Transforms backend API response (snake_case) to frontend types (camelCase)
 */

import type { CaseMetricResponse } from '../types/support';

export interface SupportMetricsFrontend {
  totalTickets: number;
  resolvedTickets: number;
  resolutionRate: number;
  bu?: string;
  mainProduct?: string;
  subProduct?: string;
  productItem?: string;
  status?: string;
  contactChannel?: string;
  caseType?: string;
  openedMonth?: number;
  resolvedMonth?: number;
}

export default class SupportMapper {
  static toFrontend(data: CaseMetricResponse): SupportMetricsFrontend {
    return {
      totalTickets: data.total_support_tickets || 0,
      resolvedTickets: data.resolved_tickets || 0,
      resolutionRate: data.resolution_rate_percent || 0,
      bu: data.bu,
      mainProduct: data.main_product,
      subProduct: data.sub_product,
      productItem: data.product_item,
      status: data.status,
      contactChannel: data.contact_channel,
      caseType: data.case_type,
      openedMonth: data.opened_yyyymm,
      resolvedMonth: data.resolved_yyyymm,
    };
  }

  static toFrontendArray(data: CaseMetricResponse[]): SupportMetricsFrontend[] {
    return data.map(item => this.toFrontend(item));
  }
}
