import { Request, Response, NextFunction } from 'express';
import { Socket } from 'socket.io';
import { User } from '../types';

export interface AuthenticatedRequest extends Request {
  user?: User;
  isAuthenticated(): boolean;
}

export const requireAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: 'Authentication required' });
};

export const optionalAuth = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (req.isAuthenticated()) {
    return next();
  }
  next();
};

export const socketAuth = (socket: Socket, next: (err?: Error) => void) => {
  const user = socket.request.user as User;
  
  if (!user) {
    return next(new Error('Authentication required'));
  }
  
  socket.data.user = user;
  next();
}; 