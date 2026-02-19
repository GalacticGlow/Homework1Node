import type { Request, Response } from "express";

import type { Book } from "../types/types";

export const BOOKS: Book[] = [
    {
        id: "1",
        title: "Clean Code",
        author: "Robert C. Martin",
        year: 2008,
        isbn: "9780132350884",
        available: true
    },
    {
        id: "2",
        title: "The Pragmatic Programmer",
        author: "Andrew Hunt",
        year: 1999,
        isbn: "9780201616224",
        available: true
    },
    {
        id: "3",
        title: "Design Patterns",
        author: "Erich Gamma",
        year: 1994,
        isbn: "9780201633610",
        available: true
    },
    {
        id: "4",
        title: "Refactoring",
        author: "Martin Fowler",
        year: 1999,
        isbn: "9780201485677",
        available: true
    },
    {
        id: "5",
        title: "You Don’t Know JS",
        author: "Kyle Simpson",
        year: 2015,
        isbn: "9781491904244",
        available: true
    },
    {
        id: "6",
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        year: 2009,
        isbn: "9780262033848",
        available: true
    },
    {
        id: "7",
        title: "The Clean Coder",
        author: "Robert C. Martin",
        year: 2011,
        isbn: "9780137081073",
        available: true
    },
    {
        id: "8",
        title: "Effective Java",
        author: "Joshua Bloch",
        year: 2018,
        isbn: "9780134685991",
        available: true
    }
];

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

type UpdateBookBody = {
    title?: string;
    author?: string;
    year?: number;
    isbn?: string;
    available?: boolean;
};



export function getBooks(req: Request, res: Response) {
    res.json({ data: BOOKS });
}

export function getBookById(
    req: Request<BookParams>,
    res: Response
) {
    const book = BOOKS.find((b) => b.id === req.params.id);

    if (!book) {
        return res.status(404).json({ error: "Book not found" });
    }

    res.json({ data: book });
}


export function createBook(
    req: Request<{}, {}, CreateBookBody>,
    res: Response
) {
    const { title, author, year, isbn } = req.body;

    const nextId =
        BOOKS.length > 0
            ? Math.max(...BOOKS.map((b) => Number(b.id))) + 1
            : 1;

    const newBook: Book = {
        id: nextId.toString(),
        title,
        author,
        year,
        isbn,
        available: true,
    };

    BOOKS.push(newBook);

    res.status(201).json({ data: newBook });
}

export function deleteBook(
    req: Request<BookParams>,
    res: Response
) {
    const index = BOOKS.findIndex((b) => b.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    BOOKS.splice(index, 1);

    res.status(204).end();
}

export function replaceBook(
    req: Request<BookParams, {}, ReplaceBookBody>,
    res: Response
) {
    const index = BOOKS.findIndex((b) => b.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ error: "Book not found" });
    }

    const { title, author, year, isbn, available } = req.body;

    if (
        title == null ||
        author == null ||
        year == null ||
        isbn == null ||
        available == null
    ) {
        return res.status(400).json({ error: "Bad request" });
    }

    const updatedBook: Book = {
        id: req.params.id,
        title,
        author,
        year,
        isbn,
        available,
    };

    BOOKS[index] = updatedBook;

    res.json({ data: updatedBook });
}