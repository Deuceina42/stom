const path = require('path');
const fs = require('fs');
const multer = require('multer');

const uploadDir = process.env.AUDIO_UPLOAD_PATH || path.join(__dirname, '..', 'public', 'audio');
const maxFileSizeMb = Number(process.env.MAX_FILE_SIZE_MB) || 50;

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, uploadDir);
    },
    filename(req, file, cb) {
        const ext = path.extname(file.originalname) || '.mp3';
        const name = `order-${req.params.id}-${Date.now()}${ext}`;
        cb(null, name);
    }
});

const audioUpload = multer({
    storage,
    limits: {
        fileSize: maxFileSizeMb * 1024 * 1024
    }
});

module.exports = { audioUpload };
