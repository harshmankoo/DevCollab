import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    senderId: Number,
    receiverId: Number,
    message: String,
    fileName: String,
    fileType: String,
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

export default Message;