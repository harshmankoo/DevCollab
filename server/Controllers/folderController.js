import Folder from "../models/Folder.js";

// CREATE FOLDER
export const createFolder = async (req, res) => {
  try {
    const { name, description, projectId } = req.body;

    const folder = await Folder.create({
      name,
      description,
      project: projectId,
    });

    res.status(201).json(folder);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to create folder",
    });
  }
};

// GET PROJECT FOLDERS
export const getFolders = async (req, res) => {
  try {
    const folders = await Folder.find({
      project: req.params.projectId,
    });

    res.status(200).json(folders);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch folders",
    });
  }
};