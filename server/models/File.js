// models/File.js

import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    name: String,

    title: String,

    description: String,

    category: String,

    tags: [String],

    fileUrl: String,

    publicId: String,

    size: Number,

    type: String,

    relativePath: String,

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
    },

    folder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Folder",
      default: null,
    },
  },
  { timestamps: true }
);

export default mongoose.model("File", fileSchema);