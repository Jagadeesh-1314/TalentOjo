import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

import { createStore, createUser, getDashboard, getStores, getUserById, getUsers } from "../controllers/admin.controller";

const router = Router();

router.get(
  "/dashboard",
  authenticate,
  authorize("ADMIN"),
  getDashboard
);

router.get(
  "/users",
  authenticate,
  authorize("ADMIN"),
  getUsers
);

router.post(
  "/create-user",
  authenticate,
  authorize("ADMIN"),
  createUser
);

router.get(
  "/users/:id",
  authenticate,
  authorize("ADMIN"),
  getUserById
);

router.post(
  "/stores",
  authenticate,
  authorize("ADMIN"),
  createStore
);

router.get(
  "/stores",
  authenticate,
  authorize("ADMIN"),
  getStores
);

export default router;