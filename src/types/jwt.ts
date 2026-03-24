import type { JwtPayload } from "jsonwebtoken";

export interface JWTPayload extends JwtPayload {
    id: string;
    role: "USER" | "ADMIN";
}