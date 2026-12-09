import { z } from "zod";
export declare const createAvisSchema: z.ZodObject<{
    agriculteurId: z.ZodString;
    note: z.ZodCoercedNumber<unknown>;
    commentaire: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strip>;
export declare const updateAvisSchema: z.ZodObject<{
    note: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    commentaire: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strict>;
export declare const listAvisQuerySchema: z.ZodObject<{
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type CreateAvisInput = z.infer<typeof createAvisSchema>;
export type UpdateAvisInput = z.infer<typeof updateAvisSchema>;
export type ListAvisQuery = z.infer<typeof listAvisQuerySchema>;
//# sourceMappingURL=avis.schemas.d.ts.map