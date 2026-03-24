import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector:'app-admin-dashboard',
  standalone:true,
  imports:[CommonModule,FormsModule],
  templateUrl:'./admin-dashboard.component.html',
  styleUrls:['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit{

selectedSection='dashboard';


/* 🔹 NAME FORMAT FUNCTION */
formatName(name:string){

return name
.trim()
.toLowerCase()
.split(' ')
.map(word => word.charAt(0).toUpperCase() + word.slice(1))
.join(' ');

}
selectedFaculty='';
filteredFeedback:any[]=[];
avgRating:any=0;

students:any[]=[];
faculty:any[]=[];
feedback:any[]=[];

researchList:any[]=[];
awardsList:any[]=[];
booksList:any[]=[];

topFaculty:any[]=[];
lowFaculty:any[]=[];
feedbackMap:any={};

searchText='';


facultyName='';
facultySubject='';
facultyIntro='';

newName=''
newEnrollment=''
newCourse=''
newSemester=''

editName=''
editEnrollment=''
editCourse=''
editSemester=''

constructor(
  private http: HttpClient,
  private admin: AdminService
){}

ngOnInit(){
 this.loadData();
 this.getResearch();
 this.getAwards();
 this.getBooks();
}

//////////////////////////////
// 🔵 GET RESEARCH
//////////////////////////////
getResearch(){
 this.http.get<any[]>("http://localhost:5000/api/faculty/research")
 .subscribe(res=>{
   this.researchList=res;
 });
}

//////////////////////////////
// 🟢 GET AWARDS
//////////////////////////////
getAwards(){
 this.http.get<any[]>("http://localhost:5000/api/faculty/awards")
 .subscribe(res=>{
   this.awardsList=res;
 });
}

//////////////////////////////
// 🟣 GET BOOKS
//////////////////////////////
getBooks(){
 this.http.get<any[]>("http://localhost:5000/api/faculty/books")
 .subscribe(res=>{
   this.booksList=res;
 });
}

//////////////////////////////////////////////////////
// ⭐⭐⭐ APPROVE RESEARCH (FIXED HERE)
//////////////////////////////////////////////////////
approveResearch(id:any){

  this.http.put("http://localhost:5000/api/faculty/research/approve/"+id,{
    status:"approved",
    marks:10
  }).subscribe(()=>{
    
    alert("Research Approved ✅");

    // 🔥 correct reload
    this.getResearch();

  });

}

//////////////////////////////////////////////////////
// APPROVE AWARD
//////////////////////////////////////////////////////
approveAward(id:any){
 this.http.put("http://localhost:5000/api/faculty/awardApprove/"+id,{marks:10})
 .subscribe(()=>{
   alert("Award approved");
   this.getAwards();
 });
}

//////////////////////////////////////////////////////
// APPROVE BOOK
//////////////////////////////////////////////////////
approveBook(id:any){
 this.http.put("http://localhost:5000/api/faculty/bookApprove/"+id,{marks:10})
 .subscribe(()=>{
   alert("Book approved");
   this.getBooks();
 });
}

rejectResearch(id:string){
  console.log("Reject clicked", id);
 this.http.put("http://localhost:5000/api/faculty/research/reject/"+id,{})
 .subscribe(()=>{
   this.getResearch();
 });
}

rejectAward(id:string){
 this.http.put("http://localhost:5000/api/faculty/awardReject/"+id,{})
 .subscribe(()=>{
   this.getAwards();
 });
}

rejectBook(id:string){
 this.http.put("http://localhost:5000/api/faculty/bookReject/"+id,{})
 .subscribe(()=>{
   this.getBooks();
 });
}

//////////////////////////////////////////////////////
// LOAD DATA
//////////////////////////////////////////////////////
loadData(){

 this.admin.getStudents()
 .subscribe(res=>this.students=res);
// FACULTY
this.admin.getFaculty()
.subscribe(res=>{
this.faculty = res;

// auto select first faculty
if(this.faculty.length > 0){
this.selectedFaculty = this.faculty[0].name;
this.filterFeedback();
}

});
 this.admin.getFeedback()
 .subscribe(res=>{
   this.feedback=res;

   // 🔴 FILTER FIRST TIME
   this.filterFeedback()

 });

}

getFeedbackCount(enrollment:any){
  if(!enrollment) return 0;
  const key = String(enrollment).trim();
  return this.feedbackMap[key] || 0;
}

buildFeedbackMap(){

  this.feedbackMap = {};

  this.feedback.forEach((f:any)=>{
    if(!f.enrollment) return;
    const enroll = String(f.enrollment).trim();
    this.feedbackMap[enroll] =
      (this.feedbackMap[enroll] || 0) + 1;
  });

}

filterFeedback(){

if(!this.selectedFaculty){
this.filteredFeedback = [];
this.avgRating = 0;
return;
}

this.filteredFeedback = this.feedback.filter(
(f:any)=> f.facultyName === this.selectedFaculty
);

let total = 0;

this.filteredFeedback.forEach((f:any)=>{
total += Number(f.average);
});

this.avgRating = this.filteredFeedback.length
? (total / this.filteredFeedback.length).toFixed(1)
: 0;

}
calculateAvg(){

if(this.filteredFeedback.length === 0){
this.avgRating = 0
return
}

let total = 0

this.filteredFeedback.forEach((f:any)=>{
total += f.average
})

this.avgRating =
(total / this.filteredFeedback.length).toFixed(1)

}

//////////////////////////////////////////////////////
// FACULTY ANALYTICS
//////////////////////////////////////////////////////
calculateFacultyStats(){

const map:any={};

this.feedback.forEach((f:any)=>{

if(!map[f.facultyName]){
map[f.facultyName]={total:0,count:0};
}

map[f.facultyName].total+=f.average;
map[f.facultyName].count++;

});

const result=Object.keys(map).map(name=>{

const avg=map[name].total/map[name].count;
return {name,avg:avg.toFixed(2)};

});

this.topFaculty=
result.sort((a:any,b:any)=>b.avg-a.avg).slice(0,3);

this.lowFaculty=
result.filter((f:any)=>f.avg<2.5);

}

//////////////////////////////////////////////////////
// SEARCH
//////////////////////////////////////////////////////
filteredStudents(){
return this.students.filter((s:any)=>
s.enrollment.toLowerCase()
.includes(this.searchText.toLowerCase())
);
}

//////////////////////////////////////////////////////
// STUDENT
//////////////////////////////////////////////////////
addStudent(){

// 🔴 EMPTY VALIDATION
if(!this.newName || !this.newEnrollment || !this.newCourse || !this.newSemester){
  alert("All fields required");
  return;
}

// 🔴 NAME VALIDATION
if(!/^[A-Za-z ]+$/.test(this.newName)){
  alert("⚠️ Name must contain only alphabets");
  return;
}

// 🔴 ENROLLMENT LENGTH
if(this.newEnrollment.length !== 15){
  alert("⚠️ Enrollment must be 15 digits");
  return;
}

// 🔴 ENROLLMENT NUMERIC
if(!/^[0-9]+$/.test(this.newEnrollment)){
  alert("⚠️ Enrollment must contain only numbers");
  return;
}

// 🔴 SEMESTER VALIDATION
const semester = Number(this.newSemester);

if(semester < 1 || semester > 10){
  alert("⚠️ Semester must be between 1 and 10");
  return;
}


// 🟢 API CALL
this.admin.addStudent({

  name:this.formatName(this.newName),   // 🔹 auto perfect name
  enrollment:this.newEnrollment.trim(),
  course:this.newCourse.trim().toUpperCase(),
  semester:semester

})
.subscribe({

  next:(res)=>{

    // 🔹 FORM RESET
    this.newName='';
    this.newEnrollment='';
    this.newCourse='';
    this.newSemester='';

    // 🔹 RELOAD TABLE
    this.loadData();

  },

  error:(err)=>{
    alert(err.error?.message || "Server Error");
  }

});

}

editId:string = '';


startEdit(s:any){

this.editId = s._id

this.editName = s.name
this.editEnrollment = s.enrollment
this.editCourse = s.course
this.editSemester = s.semester

}

saveEdit(s:any){

this.http.put('http://localhost:5000/api/students/'+s._id,{

name:this.formatName(this.editName),
enrollment:this.editEnrollment,
course:this.editCourse,
semester:this.editSemester

}).subscribe(()=>{

this.editId = ''
this.loadData()  

})

}

deleteStudent(id:string){
  this.admin.deleteStudent(id)
  .subscribe(()=>this.loadData());
}


}
