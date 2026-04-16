import { Request, Response, NextFunction } from 'express';
import * as boardsService from '../services/boards.service';

export const getBoards = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const boards = await boardsService.getAllBoards();
        res.json({ data: boards });
    } catch (error) {
        next(error);
    }
};

export const createBoard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const board = await boardsService.createBoard(req.body);
        res.status(201).json({ data: board });
    } catch (error) {
        next(error);
    }
};

export const getBoard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const board = await boardsService.getBoardById(req.params.id as string);
        res.json({ data: board });
    } catch (error) {
        next(error);
    }
};

export const updateBoard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const board = await boardsService.updateBoard(req.params.id as string, req.body);
        res.json({ data: board });
    } catch (error) {
        next(error);
    }
};

export const deleteBoard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await boardsService.deleteBoard(req.params.id as string);
        res.json({ message: 'Board deleted successfully' });
    } catch (error) {
        next(error);
    }
};

export const getArchivedCards = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const cards = await boardsService.getArchivedCards(req.params.id as string);
        res.json({ data: cards });
    } catch (error) {
        next(error);
    }
};
