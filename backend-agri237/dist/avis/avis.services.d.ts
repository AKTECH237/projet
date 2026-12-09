import type { CreateAvisInput, ListAvisQuery, UpdateAvisInput } from "./avis.schemas.js";
export declare function createAvis(auteurId: string, input: CreateAvisInput): Promise<{
    agriculteur: {
        id: string;
        nom: string;
        photoUrl: string | null;
        prenom: string | null;
    };
    auteur: {
        id: string;
        nom: string;
        photoUrl: string | null;
        prenom: string | null;
    };
} & {
    id: string;
    note: number;
    commentaire: string | null;
    createdAt: Date;
    updatedAt: Date;
    auteurId: string;
    agriculteurId: string;
}>;
export declare function listAvisByAgriculteur(agriculteurId: string, query: ListAvisQuery): Promise<{
    items: ({
        auteur: {
            id: string;
            nom: string;
            photoUrl: string | null;
            prenom: string | null;
        };
    } & {
        id: string;
        note: number;
        commentaire: string | null;
        createdAt: Date;
        updatedAt: Date;
        auteurId: string;
        agriculteurId: string;
    })[];
    resume: {
        moyenneNote: number | null;
        nombreAvis: number;
    };
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare function updateAvis(id: string, userId: string, userRole: string, input: UpdateAvisInput): Promise<{
    agriculteur: {
        id: string;
        nom: string;
        photoUrl: string | null;
        prenom: string | null;
    };
    auteur: {
        id: string;
        nom: string;
        photoUrl: string | null;
        prenom: string | null;
    };
} & {
    id: string;
    note: number;
    commentaire: string | null;
    createdAt: Date;
    updatedAt: Date;
    auteurId: string;
    agriculteurId: string;
}>;
export declare function deleteAvis(id: string, userId: string, userRole: string): Promise<void>;
//# sourceMappingURL=avis.services.d.ts.map