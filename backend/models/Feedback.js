const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({

facultyName:{
type:String,
required:true
},

enrollment:{
type:String,
required:true
},

teaching:Number,
communication:Number,
knowledge:Number,
interaction:Number,
punctuality:Number,

average:Number,

comment:String

});

module.exports = mongoose.model("Feedback",feedbackSchema);