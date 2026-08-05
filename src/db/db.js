// server connnect with database 

const mongoose = require("mongoose");    // logic of connection -> but connection in the server.js

async function connectdb(){
    await mongoose.connect("mongodb+srv://yt:1122Shaikh@backened.ilmxs82.mongodb.net/shaikh?retryWrites=true&w=majority&appName=backened");

    console.log("connected to database")

}

module.exports = connectdb;   // connection command is going to done in server.js


// mongoose connects the -> server to database 