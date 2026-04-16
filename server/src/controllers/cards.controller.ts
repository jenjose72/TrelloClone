import { Request, Response, NextFunction } from 'express';
import * as cardsService from '../services/cards.service';

export const createCard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const card = await cardsService.createCard(req.body);
        res.status(201).json({ data: card });
    } catch (error) {
        next(error);
    }
};

export const getCard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const card = await cardsService.getCardById(req.params.id as string);
        res.json({ data: card });
    } catch (error) {
        next(error);
    }
};

export const updateCard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const card = await cardsService.updateCard(req.params.id as string, req.body);
        res.json({ data: card });
    } catch (error) {
        next(error);
    }
};

export const moveCard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { listId, position } = req.body;
        const card = await cardsService.moveCard(req.params.id as string, listId, position);
        res.json({ data: card });
    } catch (error) {
        next(error);
    }
};

export const deleteCard = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log(`[DELETE] Deleting card with ID: ${req.params.id}`);
        await cardsService.deleteCard(req.params.id as string);
        res.json({ message: 'Card deleted successfully' });
    } catch (error) {
        console.error(`[DELETE] Failed to delete card ${req.params.id}:`, error);
        next(error);
    }
};

// Labels
export const addLabel = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const label = await cardsService.addLabel(req.params.id as string, req.body.labelId);
        res.status(201).json({ data: label });
    } catch (error) {
        next(error);
    }
};

export const removeLabel = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await cardsService.removeLabel(req.params.id as string, req.params.labelId as string);
        res.json({ message: 'Label removed from card' });
    } catch (error) {
        next(error);
    }
};

// Members
export const assignMember = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const member = await cardsService.assignMember(req.params.id as string, req.body.memberId);
        res.status(201).json({ data: member });
    } catch (error) {
        next(error);
    }
};

export const unassignMember = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await cardsService.unassignMember(req.params.id as string, req.params.memberId as string);
        res.json({ message: 'Member unassigned from card' });
    } catch (error) {
        next(error);
    }
};

// Checklist
export const addChecklistItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const item = await cardsService.addChecklistItem(req.params.id as string, req.body);
        res.status(201).json({ data: item });
    } catch (error) {
        next(error);
    }
};

export const updateChecklistItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const item = await cardsService.updateChecklistItem(req.params.itemId as string, req.body);
        res.json({ data: item });
    } catch (error) {
        next(error);
    }
};

export const deleteChecklistItem = async (req: Request, res: Response, next: NextFunction) => {
    try {
        await cardsService.deleteChecklistItem(req.params.itemId as string);
        res.json({ message: 'Checklist item deleted' });
    } catch (error) {
        next(error);
    }
};

// Search & Filter
export const searchCards = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { q, boardId } = req.query;
        const cards = await cardsService.searchCards(q as string, boardId as string);
        res.json({ data: cards });
    } catch (error) {
        next(error);
    }
};

export const filterCards = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { boardId, labelId, memberId, overdue } = req.query;
        const cards = await cardsService.filterCards({
            boardId: boardId as string,
            labelId: labelId as string,
            memberId: memberId as string,
            overdue: overdue === 'true',
        });
        res.json({ data: cards });
    } catch (error) {
        next(error);
    }
};
