import type { CreateAnnonceInput, ListAnnoncesQuery, UpdateAnnonceInput } from "./annonces.schemas.js";
export declare function createAnnonce(vendeurId: string, input: CreateAnnonceInput, file?: Express.Multer.File): Promise<{
    categorie: {
        id: string;
        nom: string;
    };
    photos: {
        id: string;
        url: string;
        estPrincipale: boolean;
        produitId: string;
    }[];
    vendeur: {
        adresse: string | null;
        estAgriculteur: boolean;
        id: string;
        nom: string;
        prenom: string | null;
        telephone: string | null;
    };
} & {
    id: string;
    nom: string;
    description: string;
    prix: import("@prisma/client-runtime-utils").Decimal;
    unite: string;
    localisation: string | null;
    estDisponible: boolean;
    createdAt: Date;
    updatedAt: Date;
    vendeurId: string;
    categorieId: string;
}>;
export declare function listAnnonces(query: ListAnnoncesQuery): Promise<{
    items: ({
        categorie: {
            id: string;
            nom: string;
        };
        photos: {
            id: string;
            url: string;
            estPrincipale: boolean;
            produitId: string;
        }[];
        vendeur: {
            adresse: string | null;
            estAgriculteur: boolean;
            id: string;
            nom: string;
            prenom: string | null;
        };
    } & {
        id: string;
        nom: string;
        description: string;
        prix: import("@prisma/client-runtime-utils").Decimal;
        unite: string;
        localisation: string | null;
        estDisponible: boolean;
        createdAt: Date;
        updatedAt: Date;
        vendeurId: string;
        categorieId: string;
    })[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare function getAnnonceById(id: string): Promise<{
    categorie: {
        id: string;
        nom: string;
    };
    photos: {
        id: string;
        url: string;
        estPrincipale: boolean;
        produitId: string;
    }[];
    vendeur: {
        adresse: string | null;
        estAgriculteur: boolean;
        id: string;
        nom: string;
        prenom: string | null;
        telephone: string | null;
    };
} & {
    id: string;
    nom: string;
    description: string;
    prix: import("@prisma/client-runtime-utils").Decimal;
    unite: string;
    localisation: string | null;
    estDisponible: boolean;
    createdAt: Date;
    updatedAt: Date;
    vendeurId: string;
    categorieId: string;
}>;
export declare function updateAnnonce(id: string, userId: string, userRole: string, input: UpdateAnnonceInput, file?: Express.Multer.File): Promise<{
    categorie: {
        id: string;
        nom: string;
    };
    photos: {
        id: string;
        url: string;
        estPrincipale: boolean;
        produitId: string;
    }[];
    vendeur: {
        adresse: string | null;
        estAgriculteur: boolean;
        id: string;
        nom: string;
        prenom: string | null;
    };
} & {
    id: string;
    nom: string;
    description: string;
    prix: import("@prisma/client-runtime-utils").Decimal;
    unite: string;
    localisation: string | null;
    estDisponible: boolean;
    createdAt: Date;
    updatedAt: Date;
    vendeurId: string;
    categorieId: string;
}>;
export declare function deleteAnnonce(id: string, userId: string, userRole: string): Promise<void>;
//# sourceMappingURL=annonces.services.d.ts.map