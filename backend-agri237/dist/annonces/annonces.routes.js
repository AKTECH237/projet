import { Router } from "express";
import multer from "multer";
import { requireAuth } from "../auth/auth.middlewares.js";
import { uploadPhotoAnnonce } from "./annonces.upload.js";
import { createAnnonceController, deleteAnnonceController, getAnnonceController, listAnnoncesController, updateAnnonceController, } from "./annonces.controllers.js";
const router = Router();
function handleOptionalPhotoUpload(req, res, next) {
    uploadPhotoAnnonce.single("photo")(req, res, (err) => {
        if (!err) {
            next();
            return;
        }
        if (err instanceof multer.MulterError) {
            res.status(400).json({ message: `Erreur upload : ${err.message}` });
            return;
        }
        if (err instanceof Error) {
            res.status(400).json({ message: err.message });
            return;
        }
        next(err);
    });
}
router.get("/", listAnnoncesController);
router.get("/:id", getAnnonceController);
router.post("/", requireAuth, handleOptionalPhotoUpload, createAnnonceController);
router.patch("/:id", requireAuth, handleOptionalPhotoUpload, updateAnnonceController);
router.delete("/:id", requireAuth, deleteAnnonceController);
export default router;
//# sourceMappingURL=annonces.routes.js.map