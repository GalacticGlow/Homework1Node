import type { Request, Response } from "express";

import type { Loan, Book } from "../types/types";
import {USERS} from "./userController";
import {BOOKS} from "./bookController";

export const LOANS: Loan[] = []

type LoanParams = {
    id: string;
};

type CreateLoanBody = {
    userId: string;
    bookId: string;
};

export function getLoans(req: Request, res: Response) {
    res.json({ data: LOANS });
}

export function createLoan(
    req: Request<{}, {}, CreateLoanBody>,
    res: Response
) {

    const { userId, bookId } = req.body;

    const user = USERS.find((u) => u.id === userId);
    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    const book = BOOKS.find((b) => b.id === bookId);
    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    if (!book.available) {
        return res.status(400).json({ error: "Book is already loaned" });
    }

    const nextId =
        LOANS.length > 0
            ? Math.max(...LOANS.map((l) => Number(l.id))) + 1
            : 1;

    const newLoan: Loan = {
        id: nextId.toString(),
        userId,
        bookId,
        loanDate: new Date(),
        returnDate: null,
        status: "ACTIVE",
    };

    LOANS.push(newLoan);

    book.available = false;

    res.status(201).json({ data: newLoan });
}

export function returnLoan(
    req: Request<LoanParams>,
    res: Response
) {
    const loan = LOANS.find((l) => l.id === req.params.id);

    if (!loan) {
        return res.status(404).json({ error: "Loan not found" });
    }

    if (loan.status === "RETURNED") {
        return res.status(400).json({ error: "Loan already returned" });
    }

    loan.status = "RETURNED";
    loan.returnDate = new Date();

    const book = BOOKS.find((b) => b.id === loan.bookId);
    if (book) {
        book.available = true;
    }

    res.json({ data: loan });
}