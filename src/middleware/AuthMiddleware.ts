import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";

declare global {
  namespace Express {
    interface Request {
      user?: jwt.JwtPayload | string;
    }
  }
}

export function AuthMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  // Laisser passer les requêtes préflight CORS
  if (req.method === "OPTIONS") {
    return next();
  }

  // Récupère le header d'autorisation contenant le token
  const headers = req.headers["authorization"];
  // Clé secrète pour vérifier le token
  const cle = process.env.TOKEN as jwt.Secret;

  if (!headers) {
    return res.status(401).json({ message: "Token manquant" });
  }
  // Extraction du token du header
  const token = headers?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "Token invalide" });
  }
  try {
    // Vérification et décodage du token
    const decode = jwt.verify(token, cle);
    req.user = decode;
    next();
  } catch (error) {
    return res.status(403).json({ message: "Token invalide" });
  }
}

