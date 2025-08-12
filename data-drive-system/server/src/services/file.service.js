import File from '../models/file.model.js';

export const saveFileRecord = async ({ originalName, mimeType, size, path, owner, folder=null }) => {
  const f = new File({ originalName, mimeType, size, path, owner, folder });
  return f.save();
};

export const getFilesInFolder = ({ owner, folder=null }) => {
  return File.find({ owner, folder });
};

export const getFileById = (id) => File.findById(id);

export const deleteFileById = (id) => File.findByIdAndDelete(id);
