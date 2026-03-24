import type { Request, Response } from "express";
import prisma from "../lib/prisma";

type BookParams = {
    id: string;
};

type CreateBookBody = {
    title: string;
    author: string;
    year: number;
    isbn: string;
};

type ReplaceBookBody = {
    title: string;
    author: string;
    year: number;
    isbn: string;
    available: boolean;
};

type UpdateBookBody = Partial<ReplaceBookBody>;

export async function getBooks(req: Request, res: Response) {
    const books = await prisma.book.findMany();

    res.json({ data: books });
}

export async function getBookById(
    req: Request<BookParams>,
    res: Response
) {
    const book = await prisma.book.findUnique({
        where: { id: req.params.id },
    });

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    res.json({ data: book });
}

export async function createBook(
    req: Request<{}, {}, CreateBookBody>,
    res: Response
) {
    const { title, author, year, isbn } = req.body;

    const newBook = await prisma.book.create({
        data: {
            title,
            author,
            year,
            isbn,
            available: true,
        },
    });

    res.status(201).json({ data: newBook });
}

export async function replaceBook(
    req: Request<BookParams, {}, ReplaceBookBody>,
    res: Response
) {
    const { id } = req.params;
    const { title, author, year, isbn, available } = req.body;

    try {
        const updatedBook = await prisma.book.update({
            where: { id },
            data: {
                title,
                author,
                year,
                isbn,
                available,
            },
        });

        res.json({ data: updatedBook });
    } catch {
        res.status(404).json({ error: "Book not found" });
    }
}

export async function updateBook(
    req: Request<BookParams, {}, UpdateBookBody>,
    res: Response
) {
    const { id } = req.params;

    try {
        const updatedBook = await prisma.book.update({
            where: { id },
            data: req.body,
        });

        res.json({ data: updatedBook });
    } catch {
        res.status(404).json({ error: "Book not found" });
    }
}

export async function deleteBook(
    req: Request<BookParams>,
    res: Response
) {
    try {
        await prisma.book.delete({
            where: { id: req.params.id },
        });

        res.status(204).end();
    } catch {
        res.status(404).json({ error: "Book not found" });
    }
}