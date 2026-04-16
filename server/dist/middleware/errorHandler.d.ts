import { Request, Response, NextFunction } from 'express';
import { AppError } from '../lib/AppError';
export declare const errorHandler: (err: Error | AppError, req: Request, res: Response, next: NextFunction) => void;
