import express from "express";

import * as userController from "../controllers/userController";
import { auth, requireRole } from "../middleware/auth";
import { uploadAvatarHandler, deleteAvatarHandler } from "../controllers/userController";
import { authMiddleware } from "../middleware/auth";
import { uploadAvatar } from "../middleware/upload";

const router = express.Router();

router.get("/me", auth, userController.getMe);
router.get("/", auth, requireRole("ADMIN"), userController.getUsers);
router.get("/:id", auth, requireRole("ADMIN"), userController.getUserById);
router.post("/me/avatar", authMiddleware, uploadAvatar.single("avatar"), uploadAvatarHandler);
router.delete("/me/avatar", authMiddleware, deleteAvatarHandler);

export default router;