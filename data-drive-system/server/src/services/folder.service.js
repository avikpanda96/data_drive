import Folder from '../models/folder.model.js';

export const createFolder = async ({ name, owner, parent=null }) => {
  const folder = new Folder({ name, owner, parent });
  return folder.save();
};

export const getFolderById = (id) => Folder.findById(id);

export const listFoldersByParent = ({ owner, parent=null }) => {
  return Folder.find({ owner, parent });
};

export const renameFolder = (id, name) => Folder.findByIdAndUpdate(id, { name }, { new: true });

export const deleteFolderRecursive = async (id) => {
  // In production you should cascade deletes and files; simplified here
  // Deletes folder and leaves child folders orphaned for demo - adjust as needed
  return Folder.findByIdAndDelete(id);
};
