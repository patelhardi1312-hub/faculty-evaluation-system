const mongoose = require("mongoose");

const ResearchSchema = new mongoose.Schema({
 faculty:String,
 title:String,
 journal:String,
 year:String,
 count:Number,
 status:String,
 marks:Number
});

module.exports = mongoose.model("Research", ResearchSchema);
