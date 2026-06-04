import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware";

import {
  submitRating,
  updateRating,
} from "../controllers/rating.controller";

const router = Router();

router.post(
  "/",
  authenticate,
  submitRating
);

router.put(
  "/updateRatings/:storeId",
  authenticate,
  updateRating
);

export default router;