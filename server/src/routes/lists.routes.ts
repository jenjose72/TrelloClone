import { Router } from 'express';
import * as listsController from '../controllers/lists.controller';
import { validate } from '../middleware/validate';
import { createListSchema, updateListSchema, updateListPositionSchema, listIdSchema } from '../schemas/lists.schema';

const router = Router();

router.post('/', validate(createListSchema), listsController.createList);
router.patch('/:id', validate(updateListSchema), listsController.updateList);
router.patch('/:id/position', validate(updateListPositionSchema), listsController.updatePosition);
router.delete('/:id', validate(listIdSchema), listsController.deleteList);

export default router;
