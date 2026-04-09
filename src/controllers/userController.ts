import type { Request, Response } from "express";
import type { RequestWithUser } from "../middleware/auth";

import prisma from "../lib/prisma";

import fs from "fs";
import path from "path";

export async function getUsers(req: Request, res: Response) {
    const users = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
        },
    });

    res.json({ data: users });
}

export async function getUserById(req: Request, res: Response) {
    const { id } = req.params;

    const user = await prisma.user.findUnique({
        where: { id },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
        },
    });

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    res.json({ data: user });
}

export async function getMe(req: Request, res: Response) {
    const userReq = req as RequestWithUser;

    const user = await prisma.user.findUnique({
        where: { id: userReq.user.id },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
        },
    });

    if (!user) {
        return res.status(404).json({ error: "User not found" });
    }

    res.json({ data: user });
}

export const uploadAvatarHandler = async (req: Request, res: Response) => {
    if (!req.file) return res.status(400).json({ error: "Файл не завантажено." });

    const userId = (req.user as { id: string }).id;
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) return res.status(404).json({ error: "Користувача не знайдено." });

    if (user.avatarUrl) {
        const oldPath = path.join(process.cwd(), user.avatarUrl);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    const avatarUrl = `/uploads/avatars/${req.file.filename}`;

    await prisma.user.update({
        where: { id: userId },
        data: { avatarUrl },
    });

    return res.json({ message: "Аватарку успішно оновлено.", avatarUrl });
};

export const deleteAvatarHandler = async (req: Request, res: Response) => {
    const userId = (req.user as { id: string }).id;
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user || !user.avatarUrl) return res.status(404).json({ error: "Аватарка не знайдена." });

    const filePath = path.join(process.cwd(), user.avatarUrl);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await prisma.user.update({ where: { id: userId }, data: { avatarUrl: null } });

    return res.json({ message: "Аватарку видалено." });
};