import type { Request, Response } from "express";

import type { User } from "../types/types";

export const USERS: User[] = [
    {
        id: "1",
        name: "Alice Johnson",
        email: "alice.johnson@example.com",
    },
    {
        id: "2",
        name: "Bob Smith",
        email: "bob.smith@example.com",
    },
    {
        id: "3",
        name: "Charlie Brown",
        email: "charlie.brown@example.com",
    },
    {
        id: "4",
        name: "Diana Prince",
        email: "diana.prince@example.com",
    },
    {
        id: "5",
        name: "Ethan Miller",
        email: "ethan.miller@example.com",
    },
];

type UserParams = {
    id: string;
};

type CreateUserBody = {
    name: string;
    email: string;
};

export function getUsers(req: Request, res: Response) {
    res.json({ data: USERS });
}

export function getUserById(
    req: Request<UserParams>,
    res: Response
) {
    const user = USERS.find((u) => u.id === req.params.id);

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    res.json({ data: user });
}

export function createUser(
    req: Request<{}, {}, CreateUserBody>,
    res: Response
) {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ error: "Name and email are required" });
    }

    const newUser: User = {
        id: crypto.randomUUID(),
        name,
        email,
    };

    USERS.push(newUser);

    res.status(201).json({ data: newUser });
}
