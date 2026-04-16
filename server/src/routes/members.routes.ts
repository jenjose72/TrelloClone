import { Router } from 'express';
import * as membersController from '../controllers/members.controller';

const router = Router();

router.get('/', membersController.getMembers);

export default router;
