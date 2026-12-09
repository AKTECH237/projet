import { z } from "zod";
export declare const createAnnonceSchema: z.ZodObject<{
    nom: z.ZodString;
    description: z.ZodString;
    prix: z.ZodCoercedNumber<unknown>;
    unite: z.ZodDefault<z.ZodString>;
    localisation: z.ZodOptional<z.ZodString>;
    estDisponible: z.ZodDefault<z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodBoolean, z.ZodEnum<{
        false: "false";
        true: "true";
    }>]>, z.ZodTransform<boolean, "false" | "true" | boolean>>>>;
    categorieId: z.ZodString;
}, z.core.$strip>;
export declare const updateAnnonceSchema: z.ZodObject<{
    nom: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    prix: z.ZodOptional<z.ZodCoercedNumber<unknown>>;
    unite: z.ZodOptional<z.ZodString>;
    localisation: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    estDisponible: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodBoolean, z.ZodEnum<{
        false: "false";
        true: "true";
    }>]>, z.ZodTransform<boolean, "false" | "true" | boolean>>>;
    categorieId: z.ZodOptional<z.ZodString>;
    supprimerPhoto: z.ZodOptional<z.ZodPipe<z.ZodUnion<readonly [z.ZodBoolean, z.ZodEnum<{
        false: "false";
        true: "true";
    }>]>, z.ZodTransform<boolean, "false" | "true" | boolean>>>;
}, z.core.$strict>;
export declare const listAnnoncesQuerySchema: z.ZodObject<{
    recherche: z.ZodOptional<z.ZodString>;
    categorieId: z.ZodOptional<z.ZodString>;
    vendeurId: z.ZodOptional<z.ZodString>;
    localisation: z.ZodOptional<z.ZodString>;
    disponible: z.ZodOptional<z.ZodEnum<{
        false: "false";
        true: "true";
    }>>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type CreateAnnonceInput = z.infer<typeof createAnnonceSchema>;
export type UpdateAnnonceInput = z.infer<typeof updateAnnonceSchema>;
export type ListAnnoncesQuery = z.infer<typeof listAnnoncesQuerySchema>;
//# sourceMappingURL=annonces.schemas.d.ts.map