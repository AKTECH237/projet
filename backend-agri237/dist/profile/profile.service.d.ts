import type { UpdateProfileInput } from "./profile.schema.js";
export declare function getProfileById(userId: string): Promise<{
    adresse: string | null;
    createdAt: Date;
    email: string;
    estActif: boolean;
    estAgriculteur: boolean;
    id: string;
    nom: string;
    photoUrl: string | null;
    prenom: string | null;
    role: import("../generated/prisma/enums.js").Role;
    telephone: string | null;
    updatedAt: Date;
} | null>;
export declare function updateProfileById(userId: string, data: UpdateProfileInput): Promise<{
    adresse: string | null;
    createdAt: Date;
    email: string;
    estActif: boolean;
    estAgriculteur: boolean;
    id: string;
    nom: string;
    photoUrl: string | null;
    prenom: string | null;
    role: import("../generated/prisma/enums.js").Role;
    telephone: string | null;
    updatedAt: Date;
}>;
//# sourceMappingURL=profile.service.d.ts.map