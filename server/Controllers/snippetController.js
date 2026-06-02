import Snippet from "../models/Snippet.js";

// Create Snippet
export const createSnippet = async (req, res) => {
  try {
    const snippet = await Snippet.create({
      ...req.body,
      workspaceId: req.user.workspaceId,
    });

    res.status(201).json(snippet);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create snippet",
      error,
    });
  }
};

// Get All Snippets
export const getAllSnippets = async (req, res) => {
  try {
    const snippets = await Snippet.find({ workspaceId: req.user.workspaceId });

    res.status(200).json(snippets);
  } catch (error) {
    res.status(500).json({
      message: "Failed to get snippets",
      error,
    });
  }
};

// Update Snippet
export const updateSnippet = async (req, res) => {
  try {
    const updatedSnippet = await Snippet.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(updatedSnippet);
  } catch (error) {
    res.status(500).json({
      message: "Error updating snippet",
      error,
    });
  }
};

// Delete Snippet
export const deleteSnippet = async (req, res) => {
  try {
    await Snippet.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Snippet deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting snippet",
      error,
    });
  }
};