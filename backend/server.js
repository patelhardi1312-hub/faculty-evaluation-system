const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const feedbackRoutes = require('./routes/feedbackRoutes');
const facultyRoutes = require("./routes/facultyRoutes");

const app = express();

// middleware
app.use(cors());
app.use(express.json());


// ⭐ CONNECT MONGODB
mongoose.connect("mongodb://127.0.0.1:27017/facultyDB")
.then(()=> console.log("MongoDB Connected ✅"))


// test route
app.get('/', (req,res)=>{
    res.send("API Running 🚀");
});


// routes
app.use('/api/feedback', feedbackRoutes);
app.use("/api/faculty", facultyRoutes);

// start server
app.listen(5000, ()=>{
    console.log("Server running on port 5000 🔥");
});

//api student
const studentRoutes = require('./routes/studentRoutes');
app.use('/api/students', require('./routes/studentRoutes'));

//admin
const adminRoutes = require('./routes/adminRoutes');
app.use('/api/admin', adminRoutes);


app.use('/api/faculty', require('./routes/facultyRoutes'));
