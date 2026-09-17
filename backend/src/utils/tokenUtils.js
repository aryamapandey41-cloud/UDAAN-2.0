import jwt from 'jsonwebtoken';

export const generateToken = (payload) => {
  const tokenPayload = {
    ...payload,
    jti: `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
  };
  return jwt.sign(tokenPayload, process.env.JWT_SECRET || 'udaan_super_secret_jwt_key_2026_prod', {
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  });
};

export const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET || 'udaan_super_secret_jwt_key_2026_prod');
};

export const sendTokenCookie = (res, token) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  };

  res.cookie('token', token, cookieOptions);
};
