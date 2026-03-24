// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { Router, RouterModule } from '@angular/router';
// import { HttpClient } from '@angular/common/http';

// @Component({
//  selector:'app-faculty-dashboard',
//  standalone:true,
//  imports:[CommonModule,RouterModule],
//  templateUrl:'./faculty-dashboard.component.html',
//  styleUrls:['./faculty-dashboard.component.css']
// })
// export class FacultyDashboardComponent implements OnInit{

//  faculty:any;

//  researchMarks:number=0;
//  awardMarks:number=0;
//  bookMarks:number=0;
//  total:number=0;
//  avg:number=0;

//  constructor(private http:HttpClient, private router:Router){}

//  ngOnInit(){

//   const data:any = localStorage.getItem("facultyUser");

//   if(!data){
//     this.router.navigate(['/login']);
//     return;
//   }

//   this.faculty = JSON.parse(data);

//   // ⭐ CALL API AFTER LOGIN LOAD
//   this.loadMarks();
// }

// loadMarks(){

//   const username = this.faculty.username;

//   this.http.get<any>("http://localhost:5000/api/faculty/totalMarks/"+username)
//   .subscribe((res:any)=>{

//     // ⭐ FORCE UPDATE VALUES
//     this.researchMarks = res.researchMarks || 0;
//     this.awardMarks   = res.awardMarks || 0;
//     this.bookMarks    = res.bookMarks || 0;
//     this.total        = res.total || 0;
//     this.avg          = res.avg || 0;

//     // ⭐ FORCE UI REFRESH (IMPORTANT)
//     setTimeout(()=>{},0);

//   });

// }

// logout(){
//  localStorage.removeItem("facultyUser");
//  this.router.navigate(['/faculty-login']);
// }

// openProfile(){
//  this.router.navigate(['/faculty-profile']);
// }

// }




import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';

@Component({
 selector:'app-faculty-dashboard',
 standalone:true,
 imports:[CommonModule,RouterModule,HttpClientModule],
 templateUrl:'./faculty-dashboard.component.html',
 styleUrls:['./faculty-dashboard.component.css']
})
export class FacultyDashboardComponent implements OnInit{

 faculty:any;

 researchMarks:number=0;
 awardMarks:number=0;
 bookMarks:number=0;
 total:number=0;
 avg:number=0;

 constructor(private http:HttpClient, private router:Router,private cd:ChangeDetectorRef ){}

 ngOnInit(){

 const data:any = localStorage.getItem("facultyUser");

 if(!data){
   this.router.navigate(['/login']);
   return;
 }

 this.faculty = JSON.parse(data);
 console.log("LOGGED FACULTY:", this.faculty);

 this.loadMarks();
}

loadMarks(){

 const username = this.faculty.username;

 this.http.get<any>("http://localhost:5000/api/faculty/totalMarks/"+username)
 .subscribe(data => {

   console.log("Marks:", data);

   this.researchMarks = data.researchMarks;
   this.awardMarks = data.awardMarks;
   this.bookMarks = data.bookMarks;
   this.total = data.total;
   this.avg = data.avg;

   this.cd.detectChanges();   // ⭐ FORCE UI UPDATE
 });
}

logout(){
 localStorage.removeItem("facultyUser");
 this.router.navigate(['/login']);
}

openProfile(){
 this.router.navigate(['/faculty-profile']);
}
goBack(){
  window.history.back();
}


}
