const express = require("express");
const multer = require("multer");
const path = require("path");
const PORT = 3000;

const app = express();
app.use(express.json());

// Configure multer for uploadDP
exports.uploadDP = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1024 * 300    //300kb
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['.jpeg', '.jpg', '.png'];

        const fileExtension = path.extname(file.originalname).toLowerCase();

        if (allowedTypes.includes(fileExtension)) {
            cb(null, true);
        } else {
            cb(new Error("Invalid file type"))
        }
    }
})

// Configure multer for uploadResume
exports.uploadResume = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1024 * 1024    //1mb
    },
    fileFilter: (req, file, cb) => {
        const fileExtension = path.extname(file.originalname);
        if (fileExtension === ".pdf") {
            cb(null, true);
        } else {
            cb(new Error("Invalid file type"));
        }
    }
})

// Configure multer for uploadReport
exports.uploadReport = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 1024 * 500    //500kb
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = ['.doc', '.docx'];
        const fileExtension = path.extname(file.originalname);

        if (allowedTypes.includes(fileExtension)) {
            cb(null, true);
        } else {
            cb(new Error("Invalid file type"))
        }
    }
})

const fileRouter = require("./routes/endpoints");

app.use(fileRouter);

app.listen(PORT, (req, res) => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API is accessible at: http://localhost:${PORT}/`);
})

