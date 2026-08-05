    // create the server 

    const express =  require("express");         
    const notemodel =  require("./models/note.models.js");   // for database storing
    
    const app = express();  // app is the instance of the server


    app.use(express.json())  // middleware -> make data readable for the express which is sended by the fronted/postman


    const notes = []  // array working in a ram (temporary storing value -> for that  we use database(no data loss even after the server the off))

    app.post("/notes",async(req,res)=>{
        const data = req.body;

        await notemodel.create({
            tittle:data.tittle,
            description:data.description   
        })  

        res.status(201).json({
            message: "Note created"
        })
    })

    app.get("/notes",async(req,res)=>{
        const notes = await notemodel.find();   // findone return a object (not array of objects) and find returns array([],.)
        
        res.status(200).json({
            message:"notes fetched successfully",
            notes:notes  
        })
    })


    app.delete("/notes/:id",async(req,res)=>{
        const id = req.params.id

        await notemodel.findOneAndDelete({
            _id:id
        })

        res.status(200).json({
            message:"Note deleted successfully"
        })
    })

    app.patch("/notes/:id",async(req,res)=>{
        const id=  req.params.id;
        const description = req.body.description;

        await notemodel.findOneAndUpdate({_id:id},{description:description})

        res.status(200).json({
            message:"Notes updated successfully"
        })
    })


    module.exports = app