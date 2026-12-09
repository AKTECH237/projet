import { z } from "zod";
export declare const createCategorieSchema: z.ZodObject<{
    nom: z.ZodString;
    description: z.ZodNullable<z.ZodOptional<z.ZodString>>;
}, z.core.$strip>;
export declare const updateCategorieSchema: z.ZodObject<{
    nom: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodNullable<z.ZodOptional<z.ZodString>>>;
}, z.core.$strip>;
export type CreateCategorieInput = z.infer<typeof createCategorieSchema>;
export type UpdateCategorieInput = z.infer<typeof updateCategorieSchema>;
//# sourceMappingURL=categories.schema.d.ts.map