import express from 'express';
import * as folderCtrl from '../controllers/folder.controller.js';
import { auth } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(auth);

router.post('/', folderCtrl.createFolder);
router.get('/', folderCtrl.listFolders);
router.get('/:id', folderCtrl.getFolderById);
router.patch('/:id', folderCtrl.renameFolder);
router.delete('/:id', folderCtrl.deleteFolder);

export default router;
