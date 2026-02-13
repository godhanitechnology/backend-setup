const fs = require("fs");
const path = require("path");
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folderName = "Audio";
    if (file.fieldname === "Profile") {
      folderName = "User";
    }

    const uploadPath = path.join(__dirname, `../public/assets/${folderName}`);

    fs.mkdirSync(uploadPath, { recursive: true });

    cb(null, uploadPath);
  },

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext).replace(/\s+/g, "_");
    const uniqueSuffix = Date.now() + Math.round(Math.random() * 1e9);
    const filename = `${baseName}-${uniqueSuffix}${ext}`;
    cb(null, filename);
  },
});

const upload = multer({ storage });

module.exports = upload;
