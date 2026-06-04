import { Response } from "express";
import prisma from "../config/prisma";
import bcrypt from "bcrypt";
import {
  hashPassword,
  comparePassword,
} from "../utils/hash";
import { generateToken } from "../utils/jwt";
import { AuthRequest } from "../types/auth.types";
import jwt from "jsonwebtoken";

export const register = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { name, email, address, password } =
      req.body;

    const existingUser =
      await prisma.user.findUnique({
        where: { email },
      });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    const hashedPassword =
      await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        address,
        password: hashedPassword,
        role: "USER",
      },
    });

    res.status(201).json({
      message: "User Registered Successfully",
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const login = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { email, password } = req.body;

    const user =
      await prisma.user.findUnique({
        where: { email },
      });

    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const isMatch =
      await comparePassword(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    const token = generateToken(
      user.id,
      user.role
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export const changePassword =
  async (
    req: AuthRequest,
    res: Response
  ) => {
    try {
      const userId =
        req.user?.id;

      const {
        currentPassword,
        newPassword,
      } = req.body;

      const user =
        await prisma.user.findUnique({
          where: {
            id: userId,
          },
        });

      if (!user) {
        return res.status(404).json({
          message:
            "User not found",
        });
      }

      const isMatch =
        await bcrypt.compare(
          currentPassword,
          user.password
        );

      if (!isMatch) {
        return res.status(400).json({
          message:
            "Current Password Incorrect",
        });
      }

      const hashed =
        await bcrypt.hash(
          newPassword,
          10
        );

      await prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          password: hashed,
        },
      });

      res.status(200).json({
        message:
          "Password Updated Successfully",
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        message:
          "Internal Server Error",
      });
    }
  };

export const me = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const token = req.cookies.token;

    if (!token) {
      res.status(401).json({
        message: "Unauthorized",
      });
      return;
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET!
    ) as { id: number };

    const user = await prisma.user.findUnique({
      where: {
        id: decoded.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
      },
    });

    if (!user) {
      res.status(404).json({
        message: "User not found",
      });
      return;
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(401).json({
      message: "Invalid token",
    });
  }
};

export const logout = (
  req: AuthRequest,
  res: Response
) => {
  res.clearCookie("token");

  res.status(200).json({
    success: true,
    message: "Logged out"
  });
};