const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');


// ADMIN LOGIN
router.post('/login', async (req, res) => {

  const { username, password } = req.body;

  try {

    const admin = await Admin.findOne({
      username,
      password
    });

    if (!admin) {
      return res.status(401).json({
        success:false,
        message:"Invalid Admin Credentials"
      });
    }

    res.json({
      success:true,
      message:"Admin Login Successful"
    });

  } catch(err){
    res.status(500).json({
      success:false,
      message:"Server Error"
    });
  }

});

module.exports = router;
