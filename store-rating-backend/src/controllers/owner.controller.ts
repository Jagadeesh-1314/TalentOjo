import { Response } from "express";
import { AuthRequest } from "../types/auth.types";
import prisma from "../config/prisma";

export const getOwnerDashboard = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const ownerId = req.user?.id;

    const store = await prisma.store.findUnique({
      where: {
        ownerId,
      },
      include: {
        ratings: true,
      },
    });

    if (!store) {
      return res.status(404).json({
        message: "Store not found",
      });
    }

    const avgRating =
      store.ratings.length > 0
        ? store.ratings.reduce(
          (sum, r) => sum + r.rating,
          0
        ) / store.ratings.length
        : 0;

    res.status(200).json({
      storeName: store.name,
      totalRatings: store.ratings.length,
      averageRating: Number(avgRating.toFixed(1)),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const getStoreRatings = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const ownerId = req.user?.id;

    const store = await prisma.store.findUnique({
      where: {
        ownerId,
      },
    });

    if (!store) {
      return res.status(404).json({
        message: "Store not found",
      });
    }



    const ratings =
      await prisma.rating.findMany({
        where: {
          storeId: store.id,
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              email: true,
              address: true,
            },
          },
        },
      });
    const avgRating =
      ratings.length
        ? ratings.reduce(
          (sum, r) =>
            sum + r.rating,
          0
        ) /
        ratings.length
        : 0;

    res.status(200).json({
      ratings,
      averageRating: Number(avgRating.toFixed(1)),
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};