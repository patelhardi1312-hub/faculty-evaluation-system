const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');


// ✅ SUBMIT FEEDBACK
router.post('/', async(req,res)=>{
   const feedback = await Feedback.create(req.body);
   res.json(feedback);
});

// ✅ GET ALL FEEDBACK
router.get('/', async(req,res)=>{
   try{
      const feedback = await Feedback.find().sort({createdAt:-1});
      res.json(feedback);
   }
   catch(err){
      res.status(500).json({error:err.message});
   }
});



// ✅ GET ALL FEEDBACK (ADMIN)
router.get('/all', async (req, res) => {
  try {

    const feedbacks = await Feedback.find().sort({createdAt:-1});

    res.json(feedbacks);

  } catch (err) {
    res.status(500).json({error:err.message});
  }
});


module.exports = router;
