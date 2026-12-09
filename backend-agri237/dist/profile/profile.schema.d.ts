import { z } from "zod";
export declare const updateProfileSchema: z.ZodObject<{
    nom: z.ZodOptional<z.ZodString>;
    prenom: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    telephone: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    adresse: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    photoUrl: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    estAgriculteur: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
//# sourceMappingURL=profile.schema.d.ts.map