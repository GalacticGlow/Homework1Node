import express from "express";

import bookRoutes from "./bookRoutes";
import userRoutes from "./userRoutes";
import loanRoutes from "./loanRoutes";
import authRoutes from "./auth"

const router = express.Router();

router.use("/books", bookRoutes);
router.use("/users", userRoutes);
router.use("/loans", loanRoutes);
router.use("/auth", authRoutes)

export default router;