import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import BlacklistToken from '../models/BlacklistToken.js';
import { generateToken, sendTokenCookie } from '../utils/tokenUtils.js';

export const signup = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const existingUser = await User.findOne({ username: username.trim() });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'Username is already registered' });
    }

    const user = await User.create({
      username: username.trim(),
      password: password.trim(),
    });

    const safeUser = {
      id: user._id,
      username: user.username,
      createdAt: user.createdAt,
    };

    return res.status(201).json({
      success: true,
      message: 'Account created successfully',
      user: safeUser,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username: username.trim() });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Incorrect username or password' });
    }

    const isMatch = await user.matchPassword(password.trim());
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Incorrect username or password' });
    }

    const token = generateToken({ id: user._id, username: user.username });
    sendTokenCookie(res, token);

    const safeUser = {
      id: user._id,
      username: user.username,
      createdAt: user.createdAt,
    };

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      access_token: token,
      token_type: 'bearer',
      user: safeUser,
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    const token = req.token || req.cookies?.token;

    if (token) {
      let expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);
      try {
        const decoded = jwt.decode(token);
        if (decoded && decoded.exp) {
          expiresAt = new Date(decoded.exp * 1000);
        }
      } catch (err) {
        // Fallback expiresAt
      }

      await BlacklistToken.create({
        token,
        expiresAt,
      }).catch(() => {}); // Ignore duplicate token error if already blacklisted
    }

    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    });

    return res.status(200).json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const safeUser = {
      id: req.user._id,
      username: req.user.username,
      createdAt: req.user.createdAt,
    };

    return res.status(200).json({
      success: true,
      user: safeUser,
    });
  } catch (error) {
    next(error);
  }
};
