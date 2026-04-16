import { Request, Response, NextFunction } from 'express';
export declare const getBoards: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const createBoard: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const getBoard: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const updateBoard: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export declare const deleteBoard: (req: Request, res: Response, next: NextFunction) => Promise<void>;
