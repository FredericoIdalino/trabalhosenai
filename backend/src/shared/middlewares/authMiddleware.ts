import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../errors/AppError';

interface TokenPayload {
  userId: string;
  role: string;
  iat: number;
  exp: number;
}

export interface AuthRequest extends Request {
  userId?: string;
  userRole?: string;
}

export function authMiddleware(
  req: AuthRequest,
  _res: Response,
  next: NextFunction,
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Token não fornecido', 401);
  }
  const token = authHeader.split(' ')[1];
  try {
    const secret = process.env.JWT_SECRET ?? 'secret';
    const decoded = jwt.verify(token, secret) as TokenPayload;
    req.userId = decoded.userId;
    req.userRole = decoded.role;
    next();
  } catch {
    throw new AppError('Token inválido', 401);
  }
}

export function adminMiddleware(
  req: AuthRequest,
  _res: Response,
  next: NextFunction,
): void {
  if (req.userRole !== 'admin') {
    throw new AppError('Acesso negado', 403);
  }
  next();
}
