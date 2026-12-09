import { z } from 'zod';
export const forgotPasswordSchema = z.object({
    email: z.string().trim().email('Adresse email invalide').toLowerCase(),
});
export const resetPasswordSchema = z.object({
    token: z.string().trim().min(1, 'Token requis'),
    nouveauMotDePasse: z
        .string()
        .min(8, 'Le mot de passe doit contenir au moins 8 caractères'),
});
//# sourceMappingURL=password-reset.schema.js.map