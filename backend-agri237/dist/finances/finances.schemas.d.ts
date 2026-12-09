import { z } from "zod";
export declare const createTransactionSchema: z.ZodObject<{
    libelle: z.ZodString;
    montant: z.ZodCoercedNumber<unknown>;
    categorie: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strip>;
export declare const createRecetteSchema: z.ZodObject<{
    libelle: z.ZodString;
    montant: z.ZodCoercedNumber<unknown>;
    categorie: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    produitId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const updateDepenseSchema: z.ZodObject<{
    libelle: z.ZodOptional<z.ZodString>;
    montant: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    categorie: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    date: z.ZodOptional<z.ZodCoercedDate<unknown>>;
}, z.core.$strict>;
export declare const updateRecetteSchema: z.ZodObject<{
    libelle: z.ZodOptional<z.ZodString>;
    montant: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    categorie: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    description: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    date: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    produitId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
}, z.core.$strict>;
export declare const listFinancesQuerySchema: z.ZodObject<{
    categorie: z.ZodOptional<z.ZodString>;
    dateDebut: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    dateFin: z.ZodOptional<z.ZodCoercedDate<unknown>>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type CreateTransactionInput = z.infer<typeof createTransactionSchema>;
export type CreateRecetteInput = z.infer<typeof createRecetteSchema>;
export type UpdateDepenseInput = z.infer<typeof updateDepenseSchema>;
export type UpdateRecetteInput = z.infer<typeof updateRecetteSchema>;
export type ListFinancesQuery = z.infer<typeof listFinancesQuerySchema>;
//# sourceMappingURL=finances.schemas.d.ts.map