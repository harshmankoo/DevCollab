import mongoose from "mongoose";

const snippetSchema = new mongoose.Schema(

{
    title : String ,
    language : String,
    code : String,
    description : String,
    filename : String,
    filePath : String,
    fileSize : Number,
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Workspace",
      required: true,
    }
},
{
    timestamps : true
}
)

const Snippet = mongoose.model("snippet", snippetSchema);

export default Snippet;