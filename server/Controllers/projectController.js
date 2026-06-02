import Project from "../models/Project.js";

// Create Project
export const createProject = async (req, res) => {
  try {
    const newProject = await Project.create({
      name: req.body.name,

      description: req.body.description || "",

      owner: req.body.userId,

      collaborators: req.body.collaborators || [],

      workspaceId: req.user.workspaceId,
    });

    res.status(201).json(newProject);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to create project",
    });
  }
};

// Get All Projects
export const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({ workspaceId: req.user.workspaceId })
      .populate("owner", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch projects",
    });
  }
};

// Get Single Project
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(
      req.params.id
    ).populate("owner", "name email");

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch project",
    });
  }
};

// Delete Project
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(
      req.params.id
    );

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    await project.deleteOne();

    res.status(200).json({
      message: "Project deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete project",
    });
  }
};