import { Router } from "express";

import {
  register,
  login,
  changePassword,
  logout,
  me,
} from "../controllers/auth.controller";

import {
  registerValidation,
  loginValidation,
} from "../validators/auth.validator";
import { validateRequest } from "../middleware/validation.middleware";
import { authenticate } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";


const router = Router();

router.post(
  "/register",
  registerValidation,
  validateRequest,
  register
);

router.post(
  "/login",
  loginValidation,
  validateRequest,
  login
);

router.put(
  "/change-password",
  authenticate,
  changePassword
);

router.post(
  "/logout",
  authenticate,
  logout
);

router.get(
  "/me",
  authenticate,
  authorize("ADMIN", "OWNER", "USER"),
  me
);

export default router;