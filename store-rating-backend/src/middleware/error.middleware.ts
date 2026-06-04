import {
    Response,
    NextFunction,
} from "express";
import { AuthRequest } from "../types/auth.types";

export const errorHandler = (
    err: any,
    req: AuthRequest,
    res: Response,
    next: NextFunction
) => {
    console.error(err);

    res.status(500).json({
        message: err.message || "Server Error",
    });
};