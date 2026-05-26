import cloudinary from "../utils/cloudinary.js";
import File from "../models/File.js";
import streamifier from "streamifier";

// Upload File
export const uploadFile = async (req, res) => {
  try {
    const streamUpload = () => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "devcollab",
          },
          (error, result) => {
            if (result) {
              resolve(result);
            } else {
              reject(error);
            }
          }
        );

        streamifier
          .createReadStream(req.file.buffer)
          .pipe(stream);
      });
    };

    const result = await streamUpload();

    const newFile = await File.create({
      name: req.file.originalname,

      title: req.body.title || req.file.originalname,

      description: req.body.description || "",

      category: req.body.category || "General",

      tags: req.body.tags
        ? JSON.parse(req.body.tags)
        : [],

      fileUrl: result.secure_url,

      publicId: result.public_id,

      size: req.file.size,

      type: req.file.mimetype,

      relativePath: req.body.relativePath || "",

      project: req.body.projectId,

      folder: req.body.folderId || null,

      uploadedBy: req.body.userId,
    });

    res.status(201).json(newFile);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "File upload failed",
    });
  }
};

// Get Files
export const getFiles = async (req, res) => {
  try {
    const files = await File.find({
      project: req.params.projectId,
    }).sort({ createdAt: -1 });

    res.status(200).json(files);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch files",
    });
  }
};

// Delete File
export const deleteFile = async (req, res) => {
  try {
    const file = await File.findById(req.params.id);

    if (!file) {
      return res.status(404).json({
        message: "File not found",
      });
    }

    await cloudinary.uploader.destroy(file.publicId);

    await file.deleteOne();

    res.status(200).json({
      message: "File deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Delete failed",
    });
  }
};