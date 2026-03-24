import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Location } from '@angular/common';

@Component({
 selector:'app-research-form',
 standalone:true,
 imports:[FormsModule,CommonModule],
 templateUrl:'./research-form.component.html',
 styleUrls:['./research-form.component.css']
})
export class ResearchFormComponent{

 title='';
 journal='';
 year='';
 count:any='';

 constructor(
  private http:HttpClient,
  private location:Location
  
){}

 submit(){

 const faculty:any = localStorage.getItem("facultyUser");
 const facultyData = JSON.parse(faculty);

 const data={
  faculty:facultyData.username,
  title:this.title,
  journal:this.journal,
  year:this.year,
  count:this.count,
  status:"pending",
  marks:0
 };

 this.http.post("http://localhost:5000/api/faculty/research",data)
 .subscribe((res:any)=>{
   alert("Research submitted for admin approval");
 });

 }

 goBack(){
  window.history.back();
}

}
