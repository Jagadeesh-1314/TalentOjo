import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "../types/auth.types";


export const authorize =
    (...roles: string[]) =>
        (
            req: AuthRequest,
            res: Response,
            next: NextFunction
        ): void => {

            if (!roles.includes(req.user!.role)) {
                res.status(403).json({
                    message: "Forbidden"
                });
            }

            next();
        };