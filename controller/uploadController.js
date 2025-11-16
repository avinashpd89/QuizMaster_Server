// controllers/uploadController.js
import Upload from "../model/Upload.js";
import path from "path";

// ===============================
// 📌 Upload Paragraph
// ===============================
export const uploadParagraph = async (req, res) => {
  try {
    const { paragraph } = req.body;

    if (!paragraph.trim()) {
      return res.status(400).json({ message: "Paragraph is required" });
    }

    const result = await Upload.create({
      uploadType: "paragraph",
      paragraph,
    });

    res.status(201).json({
      message: "Paragraph saved successfully",
      data: result,
    });
  } catch (err) {
    console.error("Paragraph Upload Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// ===============================
// 📌 Upload URL
// ===============================
export const uploadURL = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url.trim()) {
      return res.status(400).json({ message: "URL is required" });
    }

    const result = await Upload.create({
      uploadType: "url",
      url,
    });

    res.status(201).json({
      message: "URL saved successfully",
      data: result,
    });
  } catch (err) {
    console.error("URL Upload Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// ===============================
// 📌 Upload Image
// ===============================
export const uploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const filePath = `/uploads/${req.file.filename}`;

    const result = await Upload.create({
      uploadType: "image",
      imageUrl: filePath,
      originalFileName: req.file.originalname,
    });

    res.status(201).json({
      message: "Image uploaded successfully",
      fileName: req.file.originalname,
      filePath,
      data: result,
    });
  } catch (err) {
    console.error("Image Upload Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
