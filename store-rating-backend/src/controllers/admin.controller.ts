import { Response } from "express";
import prisma from "../config/prisma";
import bcrypt from "bcrypt";
import { AuthRequest } from "../types/auth.types";

export const getDashboard = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const totalUsers = await prisma.user.count();

    const totalStores = await prisma.store.count();

    const totalRatings = await prisma.rating.count();

    res.status(200).json({
      totalUsers,
      totalStores,
      totalRatings,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const createUser = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const {
      name,
      email,
      password,
      address,
      role,
    } = req.body;

    const exists =
      await prisma.user.findUnique({
        where: { email },
      });

    if (exists) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        address,
        role,
      },
    });

    res.status(201).json({
      message: "User Created",
      user,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const getUserById = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const id = Number(req.params.id);

    const user =
      await prisma.user.findUnique({
        where: { id },
        include: {
          store: {
            include: {
              ratings: true,
            },
          },
        },
      });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    let averageRating = null;

    if (
      user.role === "OWNER" &&
      user.store
    ) {
      const ratings =
        user.store.ratings;

      averageRating =
        ratings.length > 0
          ? ratings.reduce(
              (sum, r) =>
                sum + r.rating,
              0
            ) / ratings.length
          : 0;
    }

    res.status(200).json({
      ...user,
      averageRating,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const createStore = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const {
      name,
      email,
      address,
      ownerId,
    } = req.body;

    const owner =
      await prisma.user.findUnique({
        where: { id: ownerId },
      });

    if (
      !owner ||
      owner.role !== "OWNER"
    ) {
      return res.status(400).json({
        message:
          "Invalid Store Owner",
      });
    }

    const store =
      await prisma.store.create({
        data: {
          name,
          email,
          address,
          ownerId,
        },
      });

    res.status(201).json({
      message:
        "Store Created Successfully",
      store,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const getStores = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const stores =
      await prisma.store.findMany({
        include: {
          ratings: true,
        },
      });

    const response =
      stores.map((store) => {
        const avg =
          store.ratings.length
            ? store.ratings.reduce(
                (sum, r) =>
                  sum + r.rating,
                0
              ) /
              store.ratings.length
            : 0;

        return {
          id: store.id,
          name: store.name,
          email: store.email,
          address: store.address,
          rating: avg.toFixed(1),
        };
      });

    res.status(200).json(response);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const getUsers = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    res.status(200).json(users);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};