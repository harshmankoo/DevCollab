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

    extension: String,

    relativePath: String,

    isFavorite: {
      type: Boolean,
      default: false,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },

    folder: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Folder",
      default: null,
    },

    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("File", fileSchema);