// server/middleware/auth.ts
import type { Request, Response, NextFunction } from 'express';
import { verifyToken, type DecodedJwtPayload } from '../utils/auth';
import prisma from '../../src/lib/prisma'; // Adjust path as necessary
import type { Role } from '@prisma/client';

export interface AuthenticatedRequest extends Request {
  user?: DecodedJwtPayload & { id: string; role: Role };
}

export async function authenticateJWT(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (authHeader) {
    const token = authHeader.split(' ')[1];
    if (token) {
      const decoded = verifyToken(token);
      if (decoded) {
        // Optionally, fetch user from DB to ensure they still exist/are active
        // For now, trust the decoded token if valid
        try {
            const userFromDb = await prisma.user.findUnique({ where: { id: decoded.id }});
            if (userFromDb) {
                 req.user = { ...decoded, id: userFromDb.id, role: userFromDb.role };
                 return next();
            }
        } catch (dbError) {
            console.error("Error fetching user during authentication:", dbError);
            return res.status(500).json({ message: "Authentication error" });
        }
      }
    }
  }
  return res.status(401).json({ message: 'Unauthorized: No or invalid token provided' });
}

export function authorizeAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  if (req.user && req.user.role === 'ADMIN') {
    next();
  } else {
    res.status(403).json({ message: 'Forbidden: Admin access required' });
  }
}

export async function optionalAuthenticateJWT(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    if (token) {
      const decoded = verifyToken(token);
      if (decoded) {
         try {
            const userFromDb = await prisma.user.findUnique({ where: { id: decoded.id }});
            if (userFromDb) {
                 req.user = { ...decoded, id: userFromDb.id, role: userFromDb.role };
            }
        } catch (dbError) {
            console.error("Error fetching user during optional authentication:", dbError);
            // Don't fail the request, just don't set req.user
        }
      }
    }
  }
  next();
}
