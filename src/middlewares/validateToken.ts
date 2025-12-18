import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { TOKEN_SECRET } from "../config";

interface IPayload {
  id: string;
}

// Extendemos la interface Request para incluir la informacion del usuario como propiedad
declare global {
  namespace Express {
    interface Request {
      user?: any // O el tipo User especifico
    }
  }
}

export const authRequired = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { token } = req.cookies;

  if (!token) {
    res.status(401).json({ message: "No token, authorization denied." });
    return;
  }

  jwt.verify(token, TOKEN_SECRET, (err: any, user: any) => {
    if (err) {
      return res.status(403).json({ message: "Invalid token" });
    }

    req.user = user;
    next();
  });
};
