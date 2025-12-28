

import { db } from '../db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_key";

// LOGIN: username OR email
export const login = async (req, res) => {
  const { identifier, password } = req.body; // username or email

  try {
    const [rows] = await db.query(
      `SELECT * FROM users WHERE (username=? OR email=?) AND provider='local'`,
      [identifier, identifier]
    );

    if (rows.length === 0) {
      return res.status(403).json({
        message: "🚫 This is a demo website. Please use the demo credentials."
      });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(403).json({
      message: "🚫 This is a demo website. Please use the demo credentials."
    });

    const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, demo: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Login failed" });
  }
};

// REGISTER: disabled
export const register = (req, res) => {
  return res.status(403).json({
    message: "🚫 This is a demo website. Registration is disabled. Please log in with the demo credentials.",
    demo: true
  });
};



