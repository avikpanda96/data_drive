import { createUser, findUserByEmail, validatePassword } from '../services/user.service.js';
import jwt from 'jsonwebtoken';

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const exists = await findUserByEmail(email);
    if (exists) return res.status(400).json({ message: 'Email already registered' });
    const user = await createUser({ name, email, password });
    res.status(201).json({ message: 'User created', data: { id: user._id, email: user.email, name: user.name } });
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await findUserByEmail(email);
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await validatePassword(password, user.password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) { next(err); }
};
