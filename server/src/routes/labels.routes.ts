import { Router } from 'express';
import * as labelsController from '../controllers/labels.controller';

const router = Router();

router.get('/', labelsController.getLabels);

export default router;
