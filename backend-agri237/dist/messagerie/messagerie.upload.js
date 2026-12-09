import multer from "multer";
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 Mo
const ALLOWED_MIME_TYPES = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
};
const storage = multer.memoryStorage();
function fileFilter(_req, file, cb) {
    if (!ALLOWED_MIME_TYPES[file.mimetype]) {
        cb(new Error("Format d'image non autorisé (JPEG, PNG ou WEBP uniquement)."));
        return;
    }
    cb(null, true);
}
export const uploadImageMessage = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: MAX_FILE_SIZE,
        files: 1,
    },
});
export function getExtensionFromMime(mimeType) {
    return ALLOWED_MIME_TYPES[mimeType] ?? ".jpg";
}
//# sourceMappingURL=messagerie.upload.js.map