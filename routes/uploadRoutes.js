// routes/uploadRoutes.js
import express from "express";
import multer from "multer";
import {
  uploadParagraph,
  uploadURL,
  uploadImage,
} from "../controller/uploadController.js";

const router = express.Router();

// ========== Multer Setup for Image Upload ==========
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });


// ========================
// 📌 ROUTES
// ========================

// Paragraph upload
router.post("/upload-paragraph", uploadParagraph);

// URL upload
router.post("/upload-url", uploadURL);

// Image upload
router.post("/upload-image", upload.single("file"), uploadImage);

export default router;
