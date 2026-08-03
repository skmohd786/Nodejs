const mongoose = require("mongoose");

const noteschema = new mongoose.Schema({
    tittle:String,
    description:String           // Schema going to mentioned here
})


const notemodel = mongoose.model("note",noteschema);    // for using the crud operation

module.exports = notemodel  