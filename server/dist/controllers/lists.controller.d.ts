import { Request, Response, NextFunction } from 'express';
export declare const createList: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateList: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updatePosition: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteList: (req: Request, res: Response, next: NextFunction) => Promise<void>;
