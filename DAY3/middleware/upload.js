import multer from "multer";

console.log(multer)

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        cb(new Error("Only image files are allowed!"), false);
    }
};

const upload = multer({ storage, fileFilter,
    limits: {
        fileSize: 1024 * 1024 * 5,
    }
});
export default upload;