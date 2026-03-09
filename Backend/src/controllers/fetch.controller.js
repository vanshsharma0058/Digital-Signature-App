import Document from "../models/document.model.js";

export async function getDocument(req,res){
    try {
        const documents=await Document.find({user:req.user.id})
        if (!documents) {
            return res.status(404).json({ message: "Document not found" });
          }
        return res.status(200).json({documents})
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

//get document by id
export async function getDocumentById(req,res){
    try {
        const document=await Document.findById(req.params.id)
        return res.status(200).json({document})
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}