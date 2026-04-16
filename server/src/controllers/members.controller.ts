import { Request, Response, NextFunction } from 'express';
import * as membersService from '../services/members.service';

export const getMembers = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const members = await membersService.getAllMembers();
        res.json({ data: members });
    } catch (error) {
        next(error);
    }
};
