import cloudinary from "../config/cloudinary.js";
import File from "../models/File.js";
import Folder from "../models/Folder.js";

// CREATE FOLDER
export const createFolder = async (req, res) => {
  try {
    const { name, description, projectId } = req.body;

    const folder = await Folder.create({
      name,
      description,
      project: projectId,
      workspaceId: req.user.workspaceId,
      createdBy: req.user._id,
    });

    res.status(201).json(folder);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to create folder",
    });
  }
};
// DELETE FOLDER AND FILES
export const deleteFolder = async (req, res) => {
  try {
    const folder = await Folder.findById(req.params.id);

    if (!folder) {
      return res.status(404).json({
        message: "Folder not found",
      });
    }

    const files = await File.find({ folder: folder._id });

    await Promise.all(
      files.map(async (file) => {
        try {
          if (file.publicId) {
            await cloudinary.uploader.destroy(file.publicId, {
              resource_type: "auto",
            });
          }
        } catch (error) {
          console.log("Cloudinary cleanup error:", error);
        }
      }),
    );

    await File.deleteMany({ folder: folder._id });
    await Folder.findByIdAndDelete(folder._id);

    res.status(200).json({
      message: "Folder and files deleted",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to delete folder",
    });
  }
};
// GET PROJECT FOLDERS
export const getFolders = async (req, res) => {
  try {
    const folders = await Folder.find({
      project: req.params.projectId,
      workspaceId: req.user.workspaceId,
    });

    res.status(200).json(folders);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch folders",
    });
  }
};