import { body } from "express-validator";

export const registerValidation = [
  body("name")
    .isLength({ min: 4, max: 60 })
    .withMessage("Name must be between 4 and 60 characters"),

  body("email")
    .isEmail()
    .withMessage("Invalid email"),

  body("address")
    .isLength({ max: 400 })
    .withMessage("Address max length is 400"),

  body("password")
    .matches(/^(?=.*[A-Z])(?=.*[\W_]).{8,16}$/)
    .withMessage(
      "Password must contain uppercase letter and special character"
    ),
];

export const loginValidation = [
  body("email").isEmail(),
  body("password").notEmpty(),
];