import express from "express";

import * as userController from "../controllers/userController";
import {validateBody} from "../middleware/validate";
import {createUserSchema} from "../schemas/userSchema";

const router = express.Router();

router.get("/", userController.getUsers);
router.post("/", validateBody(createUserSchema), userController.createUser);
router.get("/:id", userController.getUserById);

export default router;