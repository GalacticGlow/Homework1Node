import express from "express";

import {
    registerController,
    loginController,
    requestPasswordReset,
    resetPassword
} from "../controllers/authController";

import { validateBody } from "../middleware/validate";
import { registerSchema, loginSchema } from "../schemas/authSchema";

const router = express.Router();

router.post(
    "/register",
    validateBody(registerSchema),
    registerController,
);

router.post("/login", validateBody(loginSchema), loginController);
router.post("/request-password-reset", requestPasswordReset);
router.post("/reset-password", resetPassword);

export default router;