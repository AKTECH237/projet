import type { CreateCategorieInput, UpdateCategorieInput } from "./categories.schema.js";
export declare class CategoriesService {
    findAll(): Promise<({
        _count: {
            produits: number;
        };
    } & {
        id: string;
        nom: string;
        description: string | null;
        createdAt: Date;
    })[]>;
    findById(id: string): Promise<({
        _count: {
            produits: number;
        };
    } & {
        id: string;
        nom: string;
        description: string | null;
        createdAt: Date;
    }) | null>;
    create(data: CreateCategorieInput): Promise<{
        id: string;
        nom: string;
        description: string | null;
        createdAt: Date;
    }>;
    update(id: string, data: UpdateCategorieInput): Promise<{
        id: string;
        nom: string;
        description: string | null;
        createdAt: Date;
    }>;
    delete(id: string): Promise<{
        id: string;
        nom: string;
        description: string | null;
        createdAt: Date;
    }>;
}
export declare const categoriesService: CategoriesService;
//# sourceMappingURL=categories.services.d.ts.map