import type { JwtPayload } from "jsonwebtoken";

export interface RequestPasswordResetDTO extends JwtPayload{
    email: string;
}

export interface ResetPasswordDTO extends JwtPayload{
    token: string;
    password: string;
}