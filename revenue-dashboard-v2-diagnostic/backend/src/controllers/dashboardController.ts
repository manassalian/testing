/**
 * Dashboard Controller
 * Handles HTTP requests and responses
 */

import type { Request, Response } from 'express';
import * as dashboardService from '@/services/dashboardService';
import type { ApiResponse } from '@/types';

/**
 * GET /api/business-units
 */
export async function getBusinessUnits(req: Request, res: Response) {
  try {
    const data = await dashboardService.getBusinessUnits();
    res.json(data);
  } catch (error) {
    console.error('Error fetching business units:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch business units',
        code: 'FETCH_BU_ERROR'
      }
    } as ApiResponse<never>);
  }
}

/**
 * GET /api/business-units/:buId
 */
export async function getBusinessUnit(req: Request, res: Response) {
  try {
    const { buId } = req.params;
    const data = await dashboardService.getBusinessUnitById(buId);

    if (!data) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Business unit not found',
          code: 'BU_NOT_FOUND'
        }
      } as ApiResponse<never>);
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching business unit:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch business unit',
        code: 'FETCH_BU_ERROR'
      }
    } as ApiResponse<never>);
  }
}

/**
 * GET /api/business-units/:buId/products
 */
export async function getProducts(req: Request, res: Response) {
  try {
    const { buId } = req.params;
    const data = await dashboardService.getProductsByBusinessUnit(buId);
    res.json(data);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch products',
        code: 'FETCH_PRODUCTS_ERROR'
      }
    } as ApiResponse<never>);
  }
}

/**
 * GET /api/products/:productId/customers
 */
export async function getCustomers(req: Request, res: Response) {
  try {
    const { productId } = req.params;
    const data = await dashboardService.getCustomersByProduct(productId);
    res.json(data);
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch customers',
        code: 'FETCH_CUSTOMERS_ERROR'
      }
    } as ApiResponse<never>);
  }
}

/**
 * GET /api/customers/:customerId
 */
export async function getCustomer(req: Request, res: Response) {
  try {
    const { customerId } = req.params;
    const data = await dashboardService.getCustomerById(customerId);

    if (!data) {
      return res.status(404).json({
        success: false,
        error: {
          message: 'Customer not found',
          code: 'CUSTOMER_NOT_FOUND'
        }
      } as ApiResponse<never>);
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching customer:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch customer',
        code: 'FETCH_CUSTOMER_ERROR'
      }
    } as ApiResponse<never>);
  }
}

/**
 * GET /api/metrics
 */
export async function getMetrics(req: Request, res: Response) {
  try {
    const { buId } = req.query;
    const data = await dashboardService.getDashboardMetrics(buId as string | undefined);
    res.json(data);
  } catch (error) {
    console.error('Error fetching metrics:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Failed to fetch metrics',
        code: 'FETCH_METRICS_ERROR'
      }
    } as ApiResponse<never>);
  }
}

/**
 * GET /api/search
 */
export async function search(req: Request, res: Response) {
  try {
    const { q } = req.query;

    if (!q || typeof q !== 'string') {
      return res.status(400).json({
        success: false,
        error: {
          message: 'Query parameter "q" is required',
          code: 'MISSING_QUERY'
        }
      } as ApiResponse<never>);
    }

    const data = await dashboardService.searchAll(q);
    res.json(data);
  } catch (error) {
    console.error('Error searching:', error);
    res.status(500).json({
      success: false,
      error: {
        message: 'Search failed',
        code: 'SEARCH_ERROR'
      }
    } as ApiResponse<never>);
  }
}
