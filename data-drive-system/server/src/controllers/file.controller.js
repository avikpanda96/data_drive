import * as fileService from '../services/file.service.js';
import path from 'path';
import fs from 'fs';

export const uploadFile = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const owner = req.user.id;
    const folder = req.body.folder || null;
    const saved = await fileService.saveFileRecord({
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      path: req.file.path,
      owner,
      folder
    });
    res.status(201).json({ data: saved });
  } catch (err) { next(err); }
};

export const listFiles = async (req, res, next) => {
  try {
    const folder = req.query.folder || null;
    const owner = req.user.id;
    const files = await fileService.getFilesInFolder({ owner, folder });
  res.json(files);
  } catch (err) { next(err); }
};

export const downloadFile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const file = await fileService.getFileById(id);
    if (!file) return res.status(404).json({ message: 'Not found' });
    res.download(file.path, file.originalName);
  } catch (err) { next(err); }
};

export const deleteFile = async (req, res, next) => {
  try {
    const { id } = req.params;
    const file = await fileService.getFileById(id);
    if (!file) return res.status(404).json({ message: 'Not found' });
    // remove from disk
    try { fs.unlinkSync(file.path); } catch(e){}
    await fileService.deleteFileById(id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
