import { Router } from 'express';
import * as boardsController from '../controllers/boards.controller';
import { validate } from '../middleware/validate';
import { createBoardSchema, updateBoardSchema, boardIdSchema } from '../schemas/boards.schema';

const router = Router();

router.get('/', boardsController.getBoards);
router.post('/', validate(createBoardSchema), boardsController.createBoard);
router.get('/:id', validate(boardIdSchema), boardsController.getBoard);
router.get('/:id/archived', validate(boardIdSchema), boardsController.getArchivedCards);
router.patch('/:id', validate(updateBoardSchema), boardsController.updateBoard);
router.delete('/:id', validate(boardIdSchema), boardsController.deleteBoard);

export default router;
