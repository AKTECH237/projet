import { z } from 'zod';
export declare const registerSchema: z.ZodObject<{
    nom: z.ZodString;
    prenom: z.ZodOptional<z.ZodString>;
    email: z.ZodString;
    telephone: z.ZodOptional<z.ZodString>;
    motDePasse: z.ZodString;
    adresse: z.ZodOptional<z.ZodString>;
    estAgriculteur: z.ZodDefault<z.ZodOptional<z.ZodBoolean>>;
}, z.core.$strip>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    motDePasse: z.ZodString;
}, z.core.$strip>;
export declare const googleCallbackQuerySchema: z.ZodObject<{
    code: z.ZodString;
    state: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
//# sourceMappingURL=auth.schema.d.ts.map