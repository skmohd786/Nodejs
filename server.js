// start the server and import the express from app.js

const app = require("./src/app.js");
const connectdb = require("./src/db/db.js")    // starting the server for the database 


app.listen(3000,()=>{        // port number => 
    console.log("server is running now on port 3000"); 
})

connectdb();