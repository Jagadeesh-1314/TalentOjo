import { Router } from "express";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";
import { getUserRatingData } from "../controllers/userRating.controller";

const router = Router();

router.get(
    "/",
    authenticate,
    authorize("USER"),
    getUserRatingData
);

export default router;