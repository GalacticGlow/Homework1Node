import express from "express";

import * as loanController from "../controllers/loanController";
import { validateBody } from "../middleware/validate";
import { createLoanSchema } from "../schemas/loanSchema";
import { auth } from "../middleware/auth";

const router = express.Router();

router.post(
    "/",
    auth,
    validateBody(createLoanSchema),
    loanController.createLoan
);

router.post(
    "/:id/return",
    auth,
    loanController.returnLoan
);

router.get("/", auth, loanController.getLoans);

export default router;