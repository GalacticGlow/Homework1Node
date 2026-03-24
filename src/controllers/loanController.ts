import type { Request, Response } from "express";
import prisma from "../lib/prisma";

import type { RequestWithUser } from "../middleware/auth";

type LoanParams = {
    id: string;
};

export async function getLoans(req: Request, res: Response) {
    const userReq = req as RequestWithUser;

    if (userReq.user.role === "ADMIN") {
        const loans = await prisma.loan.findMany();
        return res.json({ data: loans });
    }

    const loans = await prisma.loan.findMany({
        where: { userId: userReq.user.id },
    });

    res.json({ data: loans });
}

export async function createLoan(req: Request, res: Response) {
    const userReq = req as RequestWithUser;
    const { bookId } = req.body;

    const book = await prisma.book.findUnique({
        where: { id: bookId },
    });

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    if (!book.available) {
        return res.status(400).json({ error: "Book is already loaned" });
    }

    const loan = await prisma.loan.create({
        data: {
            userId: userReq.user.id,
            bookId,
            loanDate: new Date(),
            status: "ACTIVE",
        },
    });

    await prisma.book.update({
        where: { id: bookId },
        data: { available: false },
    });

    res.status(201).json({ data: loan });
}

export async function returnLoan(req: Request<LoanParams>, res: Response) {
    const { id } = req.params;

    const loan = await prisma.loan.findUnique({
        where: { id },
    });

    if (!loan) {
        return res.status(404).json({ error: "Loan not found" });
    }

    if (loan.status === "RETURNED") {
        return res.status(400).json({ error: "Loan already returned" });
    }

    const updatedLoan = await prisma.loan.update({
        where: { id },
        data: {
            status: "RETURNED",
            returnDate: new Date(),
        },
    });

    await prisma.book.update({
        where: { id: loan.bookId },
        data: { available: true },
    });

    res.json({ data: updatedLoan });
}