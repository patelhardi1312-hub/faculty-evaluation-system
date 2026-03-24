const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true,
    trim:true
  },

  enrollment:{
    type:String,
    required:true,
    unique:true,     // ❗ duplicate enrollment stop
    minlength:15,
    maxlength:15
  },

  course:{
    type:String,
    required:true
  },

  semester:{
    type:Number,
    required:true,
    min:1,
    max:10
  },

  password:{
    type:String,
    default:"123456"
  }

});

module.exports = mongoose.model("Student", studentSchema);