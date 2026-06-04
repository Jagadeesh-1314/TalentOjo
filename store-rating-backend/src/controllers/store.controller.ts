import { Response } from "express";
import prisma from "../config/prisma";
import { AuthRequest } from "../types/auth.types";

export const getStores = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const userId = req.user?.id;

    const {
      name,
      address,
    } = req.query;

    const stores =
      await prisma.store.findMany({
        where: {
          name: {
            contains: name as string,
          },
          address: {
            contains: address as string,
          },
        },
        include: {
          ratings: true,
        },
      });

    const response =
      stores.map((store) => {
        const avgRating =
          store.ratings.length
            ? store.ratings.reduce(
                (sum, r) =>
                  sum + r.rating,
                0
              ) /
              store.ratings.length
            : 0;

        const myRating =
          store.ratings.find(
            (r) =>
              r.userId === userId
          )?.rating || null;

        return {
          id: store.id,
          name: store.name,
          address: store.address,
          overallRating:
            avgRating.toFixed(1),
          myRating,
        };
      });

    res.status(200).json(response);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        "Internal Server Error",
    });
  }
};