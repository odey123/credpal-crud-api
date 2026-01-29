import { Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest } from '../types';
import { sendError } from '../utils/response';

interface JwtPayload {
  id: string;
  email: string;
}

export const authenticate = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      sendError(res, 401, 'Access denied. No token provided.');
      return;
    }

    const token = authHeader.split(' ')[1];

    if (!token) {
      sendError(res, 401, 'Access denied. Invalid token format.');
      return;
    }

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      sendError(res, 500, 'Server configuration error.');
      return;
    }

    const decoded = jwt.verify(token, jwtSecret) as JwtPayload;

    req.user = {
      id: decoded.id,
      email: decoded.email,
    };

    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      sendError(res, 401, 'Token has expired. Please login again.');
      return;
    }

    if (error instanceof jwt.JsonWebTokenError) {
      sendError(res, 401, 'Invalid token. Please login again.');
      return;
    }

    sendError(res, 500, 'Authentication failed.');
  }
};
