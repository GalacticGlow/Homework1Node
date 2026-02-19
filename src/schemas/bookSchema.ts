import { z } from "zod";

export const createBookSchema = z.object({
    title: z.string().min(1),
    author: z.string().min(1),
    year: z.number().int().gte(0),
    isbn: z.string().min(1),
});

export const replaceBookSchema = createBookSchema.extend({
    available: z.boolean(),
});