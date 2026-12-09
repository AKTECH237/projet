import { createCategorieSchema, updateCategorieSchema } from "./categories.schema.js";
import { categoriesService } from "./categories.services.js";
export class CategoriesController {
    async list(_req, res, next) {
        try {
            const categories = await categoriesService.findAll();
            return res.status(200).json({ data: categories });
        }
        catch (error) {
            return next(error);
        }
    }
    async getById(req, res, next) {
        try {
            const id = String(req.params.id);
            const categorie = await categoriesService.findById(id);
            if (!categorie) {
                return res.status(404).json({ message: "Catégorie introuvable" });
            }
            return res.status(200).json({ data: categorie });
        }
        catch (error) {
            return next(error);
        }
    }
    async create(req, res, next) {
        try {
            const parsed = createCategorieSchema.safeParse(req.body);
            if (!parsed.success) {
                return res.status(400).json({
                    message: "Données invalides",
                    errors: parsed.error.flatten().fieldErrors,
                });
            }
            const categorie = await categoriesService.create(parsed.data);
            return res.status(201).json({
                message: "Catégorie créée avec succès",
                data: categorie,
            });
        }
        catch (error) {
            // Conflit d'unicité sur Categorie.nom
            if (typeof error === "object" &&
                error !== null &&
                "code" in error &&
                error.code === "P2002") {
                return res.status(409).json({
                    message: "Une catégorie avec ce nom existe déjà",
                });
            }
            return next(error);
        }
    }
    async update(req, res, next) {
        try {
            const id = String(req.params.id);
            const parsed = updateCategorieSchema.safeParse(req.body);
            if (!parsed.success) {
                return res.status(400).json({
                    message: "Données invalides",
                    errors: parsed.error.flatten().fieldErrors,
                });
            }
            const existing = await categoriesService.findById(id);
            if (!existing) {
                return res.status(404).json({ message: "Catégorie introuvable" });
            }
            const updated = await categoriesService.update(id, parsed.data);
            return res.status(200).json({
                message: "Catégorie mise à jour",
                data: updated,
            });
        }
        catch (error) {
            if (typeof error === "object" &&
                error !== null &&
                "code" in error &&
                error.code === "P2002") {
                return res.status(409).json({
                    message: "Une catégorie avec ce nom existe déjà",
                });
            }
            return next(error);
        }
    }
    async remove(req, res, next) {
        try {
            const id = String(req.params.id);
            const existing = await categoriesService.findById(id);
            if (!existing) {
                return res.status(404).json({ message: "Catégorie introuvable" });
            }
            // Votre schéma Prisma a `onDelete: Restrict` sur Produit.categorie
            if (existing._count.produits > 0) {
                return res.status(409).json({
                    message: "Impossible de supprimer cette catégorie car des produits y sont rattachés",
                });
            }
            await categoriesService.delete(id);
            return res.status(200).json({ message: "Catégorie supprimée" });
        }
        catch (error) {
            return next(error);
        }
    }
}
export const categoriesController = new CategoriesController();
//# sourceMappingURL=categories.controllers.js.map