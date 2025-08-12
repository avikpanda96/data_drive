import * as folderService from '../services/folder.service.js';

export const createFolder = async (req, res, next) => {
  try {
    const { name, parent } = req.body;
    const owner = req.user.id;
    const folder = await folderService.createFolder({ name, owner, parent });
    res.status(201).json({ data: folder });
  } catch (err) { next(err); }
};

export const listFolders = async (req, res, next) => {
  try {
    const parent = req.query.parent || null;
    const owner = req.user.id;
    const folders = await folderService.listFoldersByParent({ owner, parent });
    res.json(folders);
  } catch (err) { next(err); }
};

export const renameFolder = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const updated = await folderService.renameFolder(id, name);
    res.json({ data: updated });
  } catch (err) { next(err); }
};

export const deleteFolder = async (req, res, next) => {
  try {
    const { id } = req.params;
    await folderService.deleteFolderRecursive(id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};

export const getFolderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const folder = await folderService.getFolderById(id);
    if (!folder) {
      return res.status(404).json({ error: 'Folder not found' });
    }
    res.json(folder);
  } catch (err) {
    next(err);
  }
};