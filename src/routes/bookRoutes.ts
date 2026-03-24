import express from "express";

import * as bookController from "../controllers/bookController";
import {
    createBookSchema,
    replaceBookSchema
} from "../schemas/bookSchema";
import { validateBody } from "../middleware/validate";
import { auth, requireRole } from "../middleware/auth";

const router = express.Router();

router.get("/", bookController.getBooks);
router.get("/:id", bookController.getBookById);

router.post(
    "/",
    auth,
    requireRole("ADMIN"),
    validateBody(createBookSchema),
    bookController.createBook
);

router.put(
    "/:id",
    auth,
    requireRole("ADMIN"),
    validateBody(replaceBookSchema),
    bookController.replaceBook
);

router.delete(
    "/:id",
    auth,
    requireRole("ADMIN"),
    bookController.deleteBook
);

export default router;