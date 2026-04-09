import multer from "multer";
import path from "path";
import { v4 as uuid } from "uuid";

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/avatars"),
    filename: (req, file, cb) => cb(null, `${uuid()}${path.extname(file.originalname)}`),
});

export const uploadAvatar = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (!["image/jpeg", "image/png"].includes(file.mimetype)) {
            return cb(new Error("Only JPEG and PNG are allowed"));
        }
        cb(null, true);
    },
});