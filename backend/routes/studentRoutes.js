const express = require('express');
const router = express.Router();
const Student = require('../models/Student');


//////////////////////////////////////
// STUDENT LOGIN
//////////////////////////////////////
router.post('/login', async (req,res)=>{

  console.log("BODY =", req.body);

  const { enrollment, password } = req.body;

  try{

    const student = await Student.findOne({
      enrollment: enrollment,
      password: password
    });

    if(!student){
      return res.status(401).json({
        success:false,
        message:"Invalid Enrollment or Password"
      });
    }

    res.json({
      success:true,
      student:student
    });

  }
  catch(err){
    console.log(err)
    res.status(500).json({
      success:false,
      message:"Server error"
    });
  }

});


//////////////////////////////////////
// ADD STUDENT
//////////////////////////////////////
router.post('/', async(req,res)=>{

 try{

  const {name,enrollment,course,semester} = req.body;

  if(!name || !enrollment || !course || !semester){
    return res.status(400).json({
      success:false,
      message:"All fields required"
    });
  }

  const existing = await Student.findOne({enrollment});

  if(existing){
    return res.status(400).json({
      success:false,
      message:"Enrollment already exists"
    });
  }

  const student = new Student({
    name,
    enrollment,
    course,
    semester
  });

  await student.save();

  res.json({
    success:true,
    message:"Student Added"
  });

 }catch(err){
  res.status(500).json({
    success:false,
    message:"Server error"
  });
 }

});


//////////////////////////////////////
// UPDATE STUDENT
//////////////////////////////////////
router.put('/:id', async (req,res)=>{

  try{

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      {
        name:req.body.name,
        enrollment:req.body.enrollment,
        course:req.body.course,
        semester:req.body.semester
      },
      { new:true }
    );

    res.json({
      success:true,
      student:updatedStudent
    });

  }
  catch(err){

    console.log("Update error:",err);

    res.status(500).json({
      success:false,
      message:"Update failed"
    });

  }

});


//////////////////////////////////////
// DELETE STUDENT
//////////////////////////////////////
router.delete('/:id', async(req,res)=>{

  try{

    await Student.findByIdAndDelete(req.params.id);

    res.json({
      success:true,
      message:"Student Deleted"
    });

  }
  catch(err){
    res.status(500).json({
      success:false,
      message:"Delete failed"
    });
  }

});


//////////////////////////////////////
// GET ALL STUDENTS
//////////////////////////////////////
router.get('/', async(req,res)=>{

  try{

    const students = await Student.find();

    res.json(students);

  }
  catch(err){
    res.status(500).json({
      success:false,
      message:"Error fetching students"
    });
  }

});


module.exports = router;