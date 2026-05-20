import mongoose from "mongoose";

const snippetSchema = new mongoose.Schema(

{
    title : String ,
    language : String,
    code : String,
    description : String,
    filename : String,
    filePath : String,
    fileSize : Number
},
{
    timestamps : true
}
)

const Snippet = mongoose.model("snippet", snippetSchema);

export default Snippet;