import User from '../models/user.model.js';
import bcrypt from 'bcrypt';

export const createUser = async ({ name, email, password }) => {
  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ name, email, password: hashed });
  return user.save();
};

export const findUserByEmail = async (email) => {
  return User.findOne({ email });
};

export const findUserById = async (id) => {
  return User.findById(id);
};

export const validatePassword = async (candidate, hash) => {
  return bcrypt.compare(candidate, hash);
};
