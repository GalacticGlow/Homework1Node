import express from "express";

import * as loanController from "../controllers/loanController";
import {validateBody} from "../middleware/validate";
import {createLoanSchema} from "../schemas/loanSchema";

const router = express.Router();

router.post("/", validateBody(createLoanSchema), loanController.createLoan);
router.post("/:id/return", loanController.returnLoan);
router.get("/", loanController.getLoans);

export default router;