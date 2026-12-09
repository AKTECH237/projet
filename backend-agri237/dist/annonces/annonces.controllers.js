import { createAnnonceSchema, listAnnoncesQuerySchema, updateAnnonceSchema, } from "./annonces.schemas.js";
import { createAnnonce, deleteAnnonce, getAnnonceById, listAnnonces, updateAnnonce, } from "./annonces.services.js";
export async function createAnnonceController(req, res, next) {
    try {
        const parsed = createAnnonceSchema.safeParse(req.body);
        if (!parsed.success) {
            res.status(400).json({
                message: "Données d'annonce invalides",
                errors: parsed.error.flatten().fieldErrors,
            });
            return;
        }
        const userId = req.user.id;
        const annonce = await createAnnonce(userId, parsed.data, req.file);
        res.status(201).json({ annonce });
    }
    catch (error) {
        next(error);
    }
}
export async function listAnnoncesController(req, res, next) {
    try {
        const parsed = listAnnoncesQuerySchema.safeParse(req.query);
        if (!parsed.success) {
            res.status(400).json({
                message: "Paramètres de recherche invalides",
                errors: parsed.error.flatten().fieldErrors,
            });
            return;
        }
        const result = await listAnnonces(parsed.data);
        res.status(200).json(result);
    }
    catch (error) {
        next(error);
    }
}
export async function getAnnonceController(req, res, next) {
    try {
        const id = String(req.params.id);
        const annonce = await getAnnonceById(id);
        res.status(200).json({ annonce });
    }
    catch (error) {
        next(error);
    }
}
export async function updateAnnonceController(req, res, next) {
    try {
        const parsed = updateAnnonceSchema.safeParse(req.body);
        if (!parsed.success) {
            res.status(400).json({
                message: "Données de mise à jour invalides",
                errors: parsed.error.flatten().fieldErrors,
            });
            return;
        }
        const id = String(req.params.id);
        const { id: userId, role } = req.user;
        const annonce = await updateAnnonce(id, userId, role, parsed.data, req.file);
        res.status(200).json({ annonce });
    }
    catch (error) {
        next(error);
    }
}
export async function deleteAnnonceController(req, res, next) {
    try {
        const id = String(req.params.id);
        const { id: userId, role } = req.user;
        await deleteAnnonce(id, userId, role);
        res.status(200).json({ message: "Annonce supprimée avec succès" });
    }
    catch (error) {
        next(error);
    }
}
//# sourceMappingURL=annonces.controllers.js.map