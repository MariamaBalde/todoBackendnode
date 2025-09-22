import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
declare global {
    namespace Express {
        interface Request {
            user?: jwt.JwtPayload | string;
        }
    }
}
export declare function AuthMiddleware(req: Request, res: Response, next: NextFunction): void | Response<any, Record<string, any>>;
//# sourceMappingURL=AuthMiddleware.d.ts.map