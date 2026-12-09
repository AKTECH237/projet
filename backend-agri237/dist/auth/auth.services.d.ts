import type { LoginInput, RegisterInput } from './auth.schema.js';
export declare class AuthError extends Error {
    statusCode: number;
    constructor(statusCode: number, message: string);
}
export declare function getGoogleAuthUrl(): string;
export declare function loginWithGoogle(code: string): Promise<{
    utilisateur: {
        adresse: string | null;
        createdAt: Date;
        email: string;
        estActif: boolean;
        estAgriculteur: boolean;
        googleId: string | null;
        id: string;
        nom: string;
        photoUrl: string | null;
        prenom: string | null;
        role: import("../generated/prisma/enums.js").Role;
        telephone: string | null;
    };
    token: string;
}>;
export declare function registerUser(input: RegisterInput): Promise<{
    utilisateur: {
        adresse: string | null;
        createdAt: Date;
        email: string;
        estActif: boolean;
        estAgriculteur: boolean;
        googleId: string | null;
        id: string;
        nom: string;
        photoUrl: string | null;
        prenom: string | null;
        role: import("../generated/prisma/enums.js").Role;
        telephone: string | null;
    };
    token: string;
}>;
export declare function loginUser(input: LoginInput): Promise<{
    utilisateur: {
        id: string;
        nom: string;
        prenom: string | null;
        email: string;
        googleId: string | null;
        telephone: string | null;
        resetPasswordToken: string | null;
        resetPasswordExpires: Date | null;
        role: import("../generated/prisma/enums.js").Role;
        estAgriculteur: boolean;
        photoUrl: string | null;
        adresse: string | null;
        estActif: boolean;
        createdAt: Date;
        updatedAt: Date;
    };
    token: string;
}>;
export declare function getCurrentUser(utilisateurId: string): Promise<{
    adresse: string | null;
    createdAt: Date;
    email: string;
    estActif: boolean;
    estAgriculteur: boolean;
    googleId: string | null;
    id: string;
    nom: string;
    photoUrl: string | null;
    prenom: string | null;
    role: import("../generated/prisma/enums.js").Role;
    telephone: string | null;
}>;
//# sourceMappingURL=auth.services.d.ts.map