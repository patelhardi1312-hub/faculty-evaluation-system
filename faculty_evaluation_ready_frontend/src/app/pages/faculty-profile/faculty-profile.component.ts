import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-faculty-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faculty-profile.component.html',
  styleUrls: ['./faculty-profile.component.css']
})
export class FacultyProfileComponent implements OnInit {
  isLoaded = false;

  faculty:any = null;

  researchList:any[]=[];
  awardsList:any[]=[];
  booksList:any[]=[];

  constructor(
  private http:HttpClient,
  private router:Router,
  private cd: ChangeDetectorRef
){}

  ngOnInit(){

    const saved = localStorage.getItem("facultyUser");

    if(!saved){
      this.router.navigate(['/login']);
      return;
    }

    this.faculty = JSON.parse(saved);

    // ⏳ small delay to ensure load after refresh
    // setTimeout(()=>{
    //   this.loadAllData();
    // },300);
    this.loadAllData();
  }

  // loadAllData(){

  //   const username = this.faculty.username;
  //   console.log("USERNAME =", username);

  //   this.http.get<any[]>("http://localhost:5000/api/faculty/research/"+username)
  //   .subscribe(res=>{
  //     this.researchList = res || [];
  //   });

  //   this.http.get<any[]>("http://localhost:5000/api/faculty/awards/"+username)
  //   .subscribe(res=>{
  //     this.awardsList = res || [];
  //   });

  //   this.http.get<any[]>("http://localhost:5000/api/faculty/books/"+username)
  //   .subscribe(res=>{
  //     this.booksList = res || [];
  //   });

  // }

  loadAllData(){

  const username = this.faculty.username;

  this.http.get<any[]>("http://localhost:5000/api/faculty/research/"+username)
  .subscribe(res=>{
    this.researchList = res || [];
    this.cd.detectChanges();   // 👈 force UI update
  });

  this.http.get<any[]>("http://localhost:5000/api/faculty/awards/"+username)
  .subscribe(res=>{
    this.awardsList = res || [];
    this.cd.detectChanges();
  });

  this.http.get<any[]>("http://localhost:5000/api/faculty/books/"+username)
  .subscribe(res=>{
    this.booksList = res || [];
    this.cd.detectChanges();
  });

}

  goBack(){
  window.history.back();
}

}
