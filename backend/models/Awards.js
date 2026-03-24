const mongoose=require("mongoose");

const schema=new mongoose.Schema({
 faculty:String,
 title:String,
 org:String,
 year:String,
 level:String,
 status:String,
 marks:Number
});

module.exports=mongoose.model("Awards",schema);
