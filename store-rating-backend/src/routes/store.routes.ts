import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware";

import {
  getStores,
} from "../controllers/store.controller";

const router = Router();

router.get(
  "/",
  authenticate,
  getStores
);

export default router;