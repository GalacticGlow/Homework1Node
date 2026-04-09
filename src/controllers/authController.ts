import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { StringValue } from "ms";

import type { Request, Response } from "express";

import { RegisterDTO, LoginDTO } from "../schemas/authSchema";

import prisma from "../lib/prisma";

import CONFIG from "../config";

import { RequestPasswordResetDTO, ResetPasswordDTO } from "../types/resetPasswordType";

import {sendMail} from "../utils/sendMail";

export async function registerController(
    req: Request<{}, {}, RegisterDTO>,
    res: Response,
) {
    const { name, email, password } = req.body;

    const existingUser = await prisma.user.findUnique({
        where: { email },
    });

    if (existingUser !== null) {
        return res.status(409).json({ message: "Email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await prisma.user.create({
        data: {
            name,
            email,
            passwordHash: hashedPassword,
            role: 'ADMIN'
        },
    });

    res.json({ message: "Registration completed" });
}

export async function loginController(
    req: Request<{}, {}, LoginDTO>,
    res: Response,
) {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (user === null) {
        console.log("Email is incorrect");
        return res.status(401).json({ message: "Email or password is incorrect" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (isPasswordValid !== true) {
        console.log("Password is incorrect");
        return res.status(401).json({ message: "Email or password is incorrect" });
    }

    const token = jwt.sign(
        {
            id: user.id,
            name: user.name,
            role: user.role,
        },
        CONFIG.jwtSecret,
        {
            expiresIn: CONFIG.jwtExpiresIn as StringValue,
        },
    );

    res.json({
        data: {
            accessToken: token,
        },
    });
}

export const requestPasswordReset = async (req: Request, res: Response) => {
    const { email } = req.body as RequestPasswordResetDTO;

    const user = await prisma.user.findUnique({ where: { email } });

    let token: string | undefined;
    let resetUrl: string | undefined;

    if (user) {
        token = jwt.sign(
            { email: user.email },
            process.env.JWT_SECRET!,
            { expiresIn: process.env.RESET_TOKEN_EXPIRES_IN || "15m" }
        );

        resetUrl = `http://localhost:8080/auth/reset-password?token=${token}`;

        await sendMail({
            to: user.email,
            from: process.env.SENDER_EMAIL!,
            subject: "Скидання пароля",
            text: `Щоб скинути пароль, перейдіть за посиланням: ${resetUrl}`,
            html: `<p>Щоб скинути пароль, натисніть <a href="${resetUrl}">тут</a></p>`,
        });
    }

    return res.json({
        message: "Якщо вказаний email зареєстрований, лист з інструкціями надіслано.",
        resetUrl
    });
};

export const resetPassword = async (req: Request, res: Response) => {
    const { token, password } = req.body as ResetPasswordDTO;
    console.log("BODY:", req.body);

    if (!token || !password) {
        return res.status(400).json({ error: "Token and password are required" });
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!) as { email: string };
        const user = await prisma.user.findUnique({ where: { email: payload.email } });

        if (!user) {
            return res.status(400).json({ error: "Невалідний токен." });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        await prisma.user.update({
            where: { email: payload.email },
            data: { passwordHash },
        });

        return res.json({ message: "Пароль успішно змінено." });
    } catch (err) {
        return res.status(400).json({ error: "Токен протермінований або невірний." });
    }
};