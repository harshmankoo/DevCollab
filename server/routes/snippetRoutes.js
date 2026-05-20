import express from "express"
import Snippet from "../models/Snippet.js";

const router = express.Router();

// create snippet

router.post("/", async(req,res)=>{
    try{
        const snippet = await Snippet.create(req.body);
        res.status(201).json(snippet)

    }catch (error){
res.status(500).json({message :"failed to create snippet", error,})
    }
    
});


// get all snippet 

router.get("/", async (req,res)=>{
    try{
        const getsnippets = await Snippet.find()

        res.status(200).json(getsnippets);

    }catch(error){res.status(500).json({message :"failed to get the snippet data ", error});
    }
})

// update snippet

router.put ("/:id", async (req,res)=>{
    try{
        const updateSnippet = await Snippet.findByIdAndUpdate(  req.params.id,req.body,{ new: true });

        res.status(200).json(updateSnippet)
    }catch(error){
        res.status(500).json({message : "error fetching the Snippets", error})
    }
});


// delete snippet 

router.delete("/:id", async (req,res)=> {
 try{
    await Snippet.findByIdAndDelete(req.params.id);

    res.status(200).json({message : "Snippet deleted succesfully"});

 }catch (error){
    res.status(500).json({message : "errro deleting task", error})
 }
})

export default router;