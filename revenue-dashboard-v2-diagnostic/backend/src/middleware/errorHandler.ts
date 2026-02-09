/**
 * Error Handler Middleware
 */

import type { Request, Response, NextFunction } from 'express';
import type { ApiResponse } from '@/types';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error('Unhandled error:', err);

  res.status(500).json({
    success: false,
    error: {
      message: process.env.NODE_ENV === 'production'
        ? 'An unexpected error occurred'
        : err.message,
      code: 'INTERNAL_SERVER_ERROR'
    }
  } as ApiResponse<never>);
}

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    error: {
      message: `Route ${req.method} ${req.path} not found`,
      code: 'NOT_FOUND'
    }
  } as ApiResponse<never>);
}
