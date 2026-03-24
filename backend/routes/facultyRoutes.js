// const router = require('express').Router();
// const Faculty = require('../models/Faculty');
// const Research = require('../models/Research');
// const Awards = require('../models/Awards');
// const Books = require('../models/Books');


// // ==============================
// // ADD RESEARCH
// // ==============================
// router.post("/research", async (req,res)=>{
//  try{
//   const research = new Research(req.body);
//   await research.save();
//   res.json({success:true});
//  }catch(err){
//   res.json({success:false});
//  }
// });

// // ==============================
// // GET ALL RESEARCH (ADMIN)
// // ==============================
// router.get("/research", async (req,res)=>{
//  const data = await Research.find();
//  res.json(data);
// });


// // ==============================
// // ADD AWARDS
// // ==============================
// router.post("/awards", async(req,res)=>{
//  try{
//   const a=new Awards(req.body);
//   await a.save();
//   res.json({success:true});
//  }catch{
//   res.json({success:false});
//  }
// });

// // ==============================
// // GET ALL AWARDS (ADMIN)
// // ==============================
// router.get("/awards", async(req,res)=>{
//  const data=await Awards.find();
//  res.json(data);
// });


// // ==============================
// // ADD BOOKS
// // ==============================
// router.post("/books", async(req,res)=>{
//  try{
//   const b=new Books(req.body);
//   await b.save();
//   res.json({success:true});
//  }catch{
//   res.json({success:false});
//  }
// });

// // ==============================
// // GET ALL BOOKS (ADMIN)
// // ==============================
// router.get("/books", async(req,res)=>{
//  const data=await Books.find();
//  res.json(data);
// });


// // ==============================
// // APPROVE RESEARCH
// // ==============================
// router.put("/research/approve/:id", async (req,res)=>{
//  await Research.findByIdAndUpdate(req.params.id,{
//   marks:req.body.marks,
//   status:req.body.status
//  });
//  res.json({success:true});
// });


// // ==============================
// // APPROVE AWARD
// // ==============================
// router.put("/awardApprove/:id", async(req,res)=>{
//  await Awards.findByIdAndUpdate(req.params.id,{
//   status:"approved",
//   marks:10
//  });
//  res.json({success:true});
// });


// // ==============================
// // APPROVE BOOK
// // ==============================
// router.put("/bookApprove/:id", async(req,res)=>{
//  await Books.findByIdAndUpdate(req.params.id,{
//   status:"approved",
//   marks:10
//  });
//  res.json({success:true});
// });


// // ==============================
// // GET FACULTY LIST (ADMIN)
// // ==============================
// router.get('/', async(req,res)=>{
//  const data = await Faculty.find();
//  res.json(data);
// });


// // ADD FACULTY
// router.post('/', async(req,res)=>{
//  const faculty = new Faculty(req.body);
//  await faculty.save();
//  res.json({success:true});
// });

// // DELETE FACULTY
// router.delete('/:id', async(req,res)=>{
//  await Faculty.findByIdAndDelete(req.params.id);
//  res.json({success:true});
// });


// // ==============================
// // TOTAL MARKS CALCULATION
// // ==============================
// router.get("/totalMarks/:name", async(req,res)=>{

//  const name=req.params.name;

//  const research = await Research.find({faculty:name,status:"approved"});
//  const awards = await Awards.find({faculty:name,status:"approved"});
//  const books = await Books.find({faculty:name,status:"approved"});

//  let researchMarks=0;
//  let awardMarks=0;
//  let bookMarks=0;

//  // research calc (max 10)
//  let totalResearch=0;
//  research.forEach(r=>{
//   totalResearch += Number(r.count || 0);
//  });

//  if(totalResearch>=5) researchMarks=10;
//  else researchMarks = totalResearch*2;

//  // awards calc
//  awardMarks = awards.length*2;
//  if(awardMarks>10) awardMarks=10;

//  // books calc
//  bookMarks = books.length*2;
//  if(bookMarks>10) bookMarks=10;

//  const total = researchMarks + awardMarks + bookMarks;
//  const avg = total/3;

//  res.json({
//   researchMarks,
//   awardMarks,
//   bookMarks,
//   total,
//   avg
//  });

// });


// // ==============================
// // GET RESEARCH BY FACULTY PROFILE
// // ==============================
// router.get("/research/:name", async(req,res)=>{
//  try{
//   const data = await Research.find({ faculty:req.params.name });
//   res.json(data);
//  }catch{
//   res.json([]);
//  }
// });


// // ==============================
// // GET AWARDS BY FACULTY PROFILE
// // ==============================
// router.get("/awards/:name", async(req,res)=>{
//  try{
//   const data = await Awards.find({ faculty:req.params.name });
//   res.json(data);
//  }catch{
//   res.json([]);
//  }
// });


// // ==============================
// // GET BOOKS BY FACULTY PROFILE
// // ==============================
// router.get("/books/:name", async(req,res)=>{
//  try{
//   const data = await Books.find({ faculty:req.params.name });
//   res.json(data);
//  }catch{
//   res.json([]);
//  }
// });

// module.exports = router;




const router = require('express').Router();
const Faculty = require('../models/Faculty');
const Research = require('../models/Research');
const Awards = require('../models/Awards');
const Books = require('../models/Books');


// ==============================
// ADD RESEARCH
// ==============================
router.post("/research", async (req,res)=>{
 try{
  const research = new Research(req.body);
  await research.save();
  res.json({success:true});
 }catch(err){
  res.json({success:false});
 }
});


// ==============================
// GET ALL RESEARCH (ADMIN)
// ==============================
router.get("/research", async (req,res)=>{
 const data = await Research.find();
 res.json(data);
});


// ==============================
// ADD AWARDS
// ==============================
router.post("/awards", async(req,res)=>{
 try{
  const a=new Awards(req.body);
  await a.save();
  res.json({success:true});
 }catch{
  res.json({success:false});
 }
});


// ==============================
// GET ALL AWARDS (ADMIN)
// ==============================
router.get("/awards", async(req,res)=>{
 const data=await Awards.find();
 res.json(data);
});


// ==============================
// ADD BOOKS
// ==============================
router.post("/books", async(req,res)=>{
 try{
  const b=new Books(req.body);
  await b.save();
  res.json({success:true});
 }catch{
  res.json({success:false});
 }
});


// ==============================
// GET ALL BOOKS (ADMIN)
// ==============================
router.get("/books", async(req,res)=>{
 const data=await Books.find();
 res.json(data);
});


// ==============================
// APPROVE RESEARCH
// ==============================
router.put("/research/approve/:id", async (req,res)=>{
 await Research.findByIdAndUpdate(req.params.id,{
  marks:10,
  status:"approved"
 });
 res.json({success:true});
});


// ==============================
// REJECT RESEARCH
// ==============================
router.put("/research/reject/:id", async (req,res)=>{
 await Research.findByIdAndUpdate(req.params.id,{
  status:"rejected",
  marks:0
 });
 res.json({success:true});
});


// ==============================
// APPROVE AWARD
// ==============================
router.put("/awardApprove/:id", async(req,res)=>{
 await Awards.findByIdAndUpdate(req.params.id,{
  status:"approved",
  marks:10
 });
 res.json({success:true});
});


// ==============================
// REJECT AWARD
// ==============================
router.put("/awardReject/:id", async(req,res)=>{
 await Awards.findByIdAndUpdate(req.params.id,{
  status:"rejected",
  marks:0
 });
 res.json({success:true});
});


// ==============================
// APPROVE BOOK
// ==============================
router.put("/bookApprove/:id", async(req,res)=>{
 await Books.findByIdAndUpdate(req.params.id,{
  status:"approved",
  marks:10
 });
 res.json({success:true});
});


// ==============================
// REJECT BOOK
// ==============================
router.put("/bookReject/:id", async(req,res)=>{
 await Books.findByIdAndUpdate(req.params.id,{
  status:"rejected",
  marks:0
 });
 res.json({success:true});
});


// ==============================
// GET FACULTY LIST (ADMIN)
// ==============================
router.get('/', async(req,res)=>{
 const faculty = await Faculty.find();
 res.json(faculty);
});


// ==============================
// ADD FACULTY
// ==============================
router.post('/', async(req,res)=>{
 const faculty = new Faculty(req.body);
 await faculty.save();
 res.json({success:true});
});


// ==============================
// DELETE FACULTY
// ==============================
router.delete('/:id', async(req,res)=>{
 await Faculty.findByIdAndDelete(req.params.id);
 res.json({success:true});
});


// ==============================
// TOTAL MARKS CALCULATION
// ==============================
router.get("/totalMarks/:name", async(req,res)=>{

 const name=req.params.name;

 const research = await Research.find({faculty:name,status:"approved"});
 const awards = await Awards.find({faculty:name,status:"approved"});
 const books = await Books.find({faculty:name,status:"approved"});

 let researchMarks=0;
 let awardMarks=0;
 let bookMarks=0;

 let totalResearch=0;
 research.forEach(r=>{
  totalResearch += Number(r.count || 0);
 });

 if(totalResearch>=5) researchMarks=10;
 else researchMarks = totalResearch*2;

 awardMarks = awards.length*2;
 if(awardMarks>10) awardMarks=10;

 bookMarks = books.length*2;
 if(bookMarks>10) bookMarks=10;

 const total = researchMarks + awardMarks + bookMarks;
 const avg = total/3;

 res.json({
  researchMarks,
  awardMarks,
  bookMarks,
  total,
  avg
 });

});


// ==============================
// GET RESEARCH BY FACULTY PROFILE
// ==============================
router.get("/research/:name", async(req,res)=>{
 try{
  const data = await Research.find({ faculty:req.params.name });
  res.json(data);
 }catch{
  res.json([]);
 }
});


// ==============================
// GET AWARDS BY FACULTY PROFILE
// ==============================
router.get("/awards/:name", async(req,res)=>{
 try{
  const data = await Awards.find({ faculty:req.params.name });
  res.json(data);
 }catch{
  res.json([]);
 }
});


// ==============================
// GET BOOKS BY FACULTY PROFILE
// ==============================
router.get("/books/:name", async(req,res)=>{
 try{
  const data = await Books.find({ faculty:req.params.name });
  res.json(data);
 }catch{
  res.json([]);
 }
});

module.exports = router;