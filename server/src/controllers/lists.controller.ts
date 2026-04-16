import { Request, Response, NextFunction } from 'express';
import * as listsService from '../services/lists.service';

export const createList = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const list = await listsService.createList(req.body);
        res.status(201).json({ data: list });
    } catch (error) {
        next(error);
    }
};

export const updateList = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const list = await listsService.updateList(req.params.id as string, req.body);
        res.json({ data: list });
    } catch (error) {
        next(error);
    }
};

export const updatePosition = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const list = await listsService.updateListPosition(req.params.id as string, req.body.position);
        res.json({ data: list });
    } catch (error) {
        next(error);
    }
};

export const deleteList = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await listsService.deleteList(req.params.id as string);
        res.json({ message: 'List deleted successfully' });
    } catch (error) {
        next(error);
    }
};
