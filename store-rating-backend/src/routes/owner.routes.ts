import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { getOwnerDashboard, getStoreRatings } from "../controllers/owner.controller";

const router = Router();

router.get(
  "/dashboard",
  authenticate,
  authorize("OWNER"),
  getOwnerDashboard
);

router.get(
  "/ratings",
  authenticate,
  authorize("OWNER"),
  getStoreRatings
);

export default router;