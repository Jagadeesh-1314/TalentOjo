import prisma from "../config/prisma";
import { Response } from "express";
import { AuthRequest } from "../types/auth.types";

export const getUserRatingData = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        const userId = req.user?.id;

        const userData = await prisma.user.findUnique({
            where: {
                id: userId,
            },
        });

        if (!userData) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        const ratings =
            await prisma.rating.findMany({
                where: {
                    userId: userData.id,
                },
            });
        res.status(200).json(ratings);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};