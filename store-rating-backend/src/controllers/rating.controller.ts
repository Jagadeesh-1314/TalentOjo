import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../types/auth.types";

export const submitRating = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        const {
            storeId,
            rating,
        } = req.body;

        if (
            rating < 1 ||
            rating > 5
        ) {
            return res.status(400).json({
                message:
                    "Rating must be between 1 and 5",
            });
        }

        const existing = await prisma.rating.findUnique({
            where: {
                userId_storeId: {
                    userId,
                    storeId,
                },
            },
        });

        if (existing) {
            return res.status(400).json({
                message:
                    "Rating already exists",
            });
        }

        const newRating =
            await prisma.rating.create({
                data: {
                    userId,
                    storeId,
                    rating,
                },
            });

        res.status(201).json({
            message:
                "Rating Submitted",
            rating: newRating,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message:
                "Internal Server Error",
        });
    }
};

export const updateRating = async (
    req: AuthRequest,
    res: Response
) => {
    try {
        const userId = req.user?.id;

        if (!userId) {
            return res.status(401).json({
                message: "Unauthorized",
            });
        }

        const storeId = Number(
            req.params.storeId
        );

        const { rating } = req.body;

        if (
            rating < 1 ||
            rating > 5
        ) {
            return res.status(400).json({
                message:
                    "Rating must be between 1 and 5",
            });
        }

        const existing =
            await prisma.rating.findUnique({
                where: {
                    userId_storeId: {
                        userId,
                        storeId,
                    },
                },
            });

        if (!existing) {
            return res.status(404).json({
                message:
                    "Rating not found",
            });
        }

        const updated =
            await prisma.rating.update({
                where: {
                    id: existing.id,
                },
                data: {
                    rating,
                },
            });

        res.status(200).json({
            message:
                "Rating Updated",
            rating: updated,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message:
                "Internal Server Error",
        });
    }
};