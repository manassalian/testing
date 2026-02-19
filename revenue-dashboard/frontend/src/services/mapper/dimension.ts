/**
 * Dimension Mapper
 * Transforms backend API response (snake_case) to frontend types (camelCase)
 */

import type { BUDimension, ProductDimension } from '../types/dimension';

export interface BUDimensionFrontend {
  buId: string;
  buName: string;
  divId?: string;
}

export interface ProductDimensionFrontend {
  productKey: string;
  productName: string;
  subProductName: string;
  productItemName: string;
}

export default class DimensionMapper {
  static toBUFrontend(data: BUDimension): BUDimensionFrontend {
    return {
      buId: data.bu_id,
      buName: data.bu_name,
      divId: data.div_id,
    };
  }

  static toBUFrontendArray(data: BUDimension[]): BUDimensionFrontend[] {
    return data.map(item => this.toBUFrontend(item));
  }

  static toProductFrontend(data: ProductDimension): ProductDimensionFrontend {
    return {
      productKey: data.product_key,
      productName: data.product_name,
      subProductName: data.sub_product_name,
      productItemName: data.product_item_name,
    };
  }

  static toProductFrontendArray(data: ProductDimension[]): ProductDimensionFrontend[] {
    return data.map(item => this.toProductFrontend(item));
  }
}
