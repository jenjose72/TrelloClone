import { Request, Response, NextFunction } from 'express';
import * as labelsService from '../services/labels.service';

export const getLabels = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const labels = await labelsService.getAllLabels();
        res.json({ data: labels });
    } catch (error) {
        next(error);
    }
};
