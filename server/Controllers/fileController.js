// import cloudinary from "../utils/cloudinary.js";
import cloudinary from "../config/cloudinary.js";
import File from "../models/File.js";

// ==========================
// UPLOAD FILE
// ==========================

export const uploadFile = async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);
    // console.log("api_KEY:", process.env.CLOUDINARY_API_KEY);

    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const result = await cloudinary.uploader.upload(
      `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`,
      {
        resource_type: "auto",
        folder: "devcollab",
      }
    );

    const file = await File.create({
      name:
        req.body.name ||
        req.file.originalname,

      title:
        req.body.title ||
        req.file.originalname,

      description:
        req.body.description ||
        "No description",

      category:
        req.body.category ||
        "General",

      tags:
        typeof req.body.tags ===
        "string"
          ? JSON.parse(req.body.tags)
          : [],

      fileUrl: result.secure_url,

      publicId: result.public_id,

      size: req.file.size,

      type: req.file.mimetype,

      relativePath:
        req.body.relativePath || "",

      project: req.body.projectId,

      folder:
        req.body.folderId || null,

      workspaceId: req.user.workspaceId,
      uploadedBy: req.user._id,
    });

    res.status(201).json(file);
  } catch (error) {
    console.log(
      "UPLOAD ERROR:",
      error
    );

    res.status(500).json({
      message: "Upload failed",
      error: error.message,
    });
  }
};

// ==========================
// GET FILES
// ==========================

export const getFiles = async (
  req,
  res
) => {
  try {
    const files = await File.find({
      project: req.params.projectId,
      workspaceId: req.user.workspaceId,
    });

    res.status(200).json(files);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message:
        "Failed to fetch files",
    });
  }
};

// ==========================
// DELETE FILE
// ==========================

export const deleteFile = async (
  req,
  res
) => {
  try {
    const file =
      await File.findById(
        req.params.id
      );

    if (!file) {
      return res.status(404).json({
        message: "File not found",
      });
    }

    await cloudinary.uploader.destroy(
      file.publicId
    );

    await File.findByIdAndDelete(
      req.params.id
    );

    res.status(200).json({
      message: "File deleted",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Delete failed",
    });
  }
};