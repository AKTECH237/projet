import type { CreateRecetteInput, CreateTransactionInput, ListFinancesQuery, UpdateDepenseInput, UpdateRecetteInput } from "./finances.schemas.js";
export declare function createDepense(utilisateurId: string, input: CreateTransactionInput): Promise<{
    id: string;
    libelle: string;
    montant: import("@prisma/client-runtime-utils").Decimal;
    categorie: string | null;
    description: string | null;
    date: Date;
    createdAt: Date;
    utilisateurId: string;
}>;
export declare function listDepenses(utilisateurId: string, query: ListFinancesQuery): Promise<{
    items: {
        id: string;
        libelle: string;
        montant: import("@prisma/client-runtime-utils").Decimal;
        categorie: string | null;
        description: string | null;
        date: Date;
        createdAt: Date;
        utilisateurId: string;
    }[];
    totalMontant: number | import("@prisma/client-runtime-utils").Decimal;
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare function updateDepense(id: string, utilisateurId: string, input: UpdateDepenseInput): Promise<{
    id: string;
    libelle: string;
    montant: import("@prisma/client-runtime-utils").Decimal;
    categorie: string | null;
    description: string | null;
    date: Date;
    createdAt: Date;
    utilisateurId: string;
}>;
export declare function deleteDepense(id: string, utilisateurId: string): Promise<void>;
export declare function createRecette(utilisateurId: string, input: CreateRecetteInput): Promise<{
    produit: {
        id: string;
        nom: string;
        unite: string;
    } | null;
} & {
    id: string;
    libelle: string;
    montant: import("@prisma/client-runtime-utils").Decimal;
    categorie: string | null;
    description: string | null;
    date: Date;
    createdAt: Date;
    utilisateurId: string;
    produitId: string | null;
}>;
export declare function listRecettes(utilisateurId: string, query: ListFinancesQuery): Promise<{
    items: ({
        produit: {
            id: string;
            nom: string;
            unite: string;
        } | null;
    } & {
        id: string;
        libelle: string;
        montant: import("@prisma/client-runtime-utils").Decimal;
        categorie: string | null;
        description: string | null;
        date: Date;
        createdAt: Date;
        utilisateurId: string;
        produitId: string | null;
    })[];
    totalMontant: number | import("@prisma/client-runtime-utils").Decimal;
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}>;
export declare function updateRecette(id: string, utilisateurId: string, input: UpdateRecetteInput): Promise<{
    produit: {
        id: string;
        nom: string;
        unite: string;
    } | null;
} & {
    id: string;
    libelle: string;
    montant: import("@prisma/client-runtime-utils").Decimal;
    categorie: string | null;
    description: string | null;
    date: Date;
    createdAt: Date;
    utilisateurId: string;
    produitId: string | null;
}>;
export declare function deleteRecette(id: string, utilisateurId: string): Promise<void>;
export declare function getBilanFinancier(utilisateurId: string, query: Pick<ListFinancesQuery, "dateDebut" | "dateFin">): Promise<{
    totalRecettes: number;
    totalDepenses: number;
    soldeNet: number;
}>;
//# sourceMappingURL=finances.services.d.ts.map