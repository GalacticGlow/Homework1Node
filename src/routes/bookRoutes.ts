import express from "express";

import * as bookController from "../controllers/bookController";
import {
    createBookSchema,
    replaceBookSchema,
    updateBookSchema
} from "../schemas/bookSchema"
import {validateBody} from "../middleware/validate";

const router = express.Router();
const jsonParser = express.json();

router.get("/", bookController.getBooks);
router.get("/:id", bookController.getBookById);
router.post("/", validateBody(createBookSchema), jsonParser, bookController.createBook);
router.put("/:id", validateBody(replaceBookSchema), jsonParser, bookController.replaceBook);
router.delete("/:id", bookController.deleteBook);

export default router;