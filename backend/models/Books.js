const mongoose=require("mongoose");

const schema=new mongoose.Schema({
 faculty:String,
 title:String,
 type:String,
 year:String,
 role:String,
 status:String,
 marks:Number
});

module.exports=mongoose.model("Books",schema);
