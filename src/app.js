// create the server 

const express =  require("express");

const app = express();  // app is the instance of the server


app.use(express.json())  // middleware -> make data readable for the express which is sended by the fronted/postman


const notes = []  // array working in a ram (temporary storing value -> for the we use database(no data loss even after the server the off))


// post method(name of api -> notes) -> create new resource on the server

app.post('/notes',(req,res)=>{
    notes.push(req.body)                            // data(req ke body me) is pushed into notes array

    res.status(201).json({
        message:"notes create successfully"         // sends the reponse to the postman as well
    })                                               // 201 status code -> resource create  using post method 
})


// get method -> sends the data from the server to fronted 

app.get('/notes',(req,res)=>{

    res.status(200).json({
        message: "notes fetch successfullt",
        notes: notes    // array sends to fronted 
    })
})

// delete/notes/index(sat which notes objects delete)=> after notes -> dynamic parts(caled params) -> use :(colon)

app.delete('/notes/:index',(req,res)=>{
    const index = req.params.index ;
    delete notes[index]

    res.status(200).json({
        message:"note deleted successfully"
    })
})

module.exports = app


// patch method -> to update some detailes partially

app.patch("/notes/:index",(req,res)=>{
    const index = req.params.index;
    const description = req.body.description  // the details contained the body which needed to change in the original array
    
    notes[index].description = description;   // updates 

    res.status(200).json({
        message:"note updated successfully"
    })
}) 