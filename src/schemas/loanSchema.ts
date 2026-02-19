import { z } from "zod";

export const createLoanSchema = z.object({
    userId: z.string().min(1),
    bookId: z.string().min(1),
});