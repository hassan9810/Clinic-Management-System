const crypto = require("crypto");
const fs = require("fs");
const multer = require("multer");

const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2 MB

/* the extension comes from this list, never from the client */
const IMAGE_EXTENSIONS = {
  "image/jpeg": "jpeg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

const setMulter = (user_type) => {
  const directory = `images/${user_type}s`;
  fs.mkdirSync(directory, { recursive: true });

  const multerStorage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, directory);
    },
    filename: (req, file, cb) => {
      const extension = IMAGE_EXTENSIONS[file.mimetype];
      cb(null, `${user_type}-${crypto.randomUUID()}.${extension}`);
    },
  });
  const multerFilter = (req, file, cb) => {
    cb(null, Object.hasOwn(IMAGE_EXTENSIONS, file.mimetype));
  };
  return multer({
    storage: multerStorage,
    fileFilter: multerFilter,
    limits: { fileSize: MAX_IMAGE_SIZE, files: 1 },
  });
};
module.exports.setMulter = setMulter;
