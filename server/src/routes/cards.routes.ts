import { Router } from 'express';
import * as cardsController from '../controllers/cards.controller';
import { validate } from '../middleware/validate';
import {
    createCardSchema,
    updateCardSchema,
    moveCardSchema,
    cardIdSchema,
    addLabelSchema,
    removeLabelSchema,
    assignMemberSchema,
    unassignMemberSchema,
    addChecklistItemSchema,
    updateChecklistItemSchema,
    deleteChecklistItemSchema,
} from '../schemas/cards.schema';

const router = Router();

// Search & Filter (must be before :id routes)
router.get('/search', cardsController.searchCards);
router.get('/filter', cardsController.filterCards);

// Basic CRUD
router.post('/', validate(createCardSchema), cardsController.createCard);
router.get('/:id', validate(cardIdSchema), cardsController.getCard);
router.patch('/:id', validate(updateCardSchema), cardsController.updateCard);
router.patch('/:id/move', validate(moveCardSchema), cardsController.moveCard);
router.delete('/:id', validate(cardIdSchema), cardsController.deleteCard);

// Labels
router.post('/:id/labels', validate(addLabelSchema), cardsController.addLabel);
router.delete('/:id/labels/:labelId', validate(removeLabelSchema), cardsController.removeLabel);

// Members
router.post('/:id/members', validate(assignMemberSchema), cardsController.assignMember);
router.delete('/:id/members/:memberId', validate(unassignMemberSchema), cardsController.unassignMember);

// Checklist
router.post('/:id/checklist', validate(addChecklistItemSchema), cardsController.addChecklistItem);
router.patch('/:id/checklist/:itemId', validate(updateChecklistItemSchema), cardsController.updateChecklistItem);
router.delete('/:id/checklist/:itemId', validate(deleteChecklistItemSchema), cardsController.deleteChecklistItem);

export default router;
