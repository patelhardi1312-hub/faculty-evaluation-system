import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Location } from '@angular/common';

@Component({
 selector:'app-awards-form',
 standalone:true,
 imports:[FormsModule,CommonModule],
 templateUrl:'./awards-form.component.html',
 styleUrls:['./awards-form.component.css']
})
export class AwardsFormComponent{

 title='';
 org='';
 year='';
 level='';

 constructor(private http:HttpClient){}

 submit(){

 const faculty:any = localStorage.getItem("facultyUser");
 const f = JSON.parse(faculty);

 const data={
  faculty:f.username,
  title:this.title,
  org:this.org,
  year:this.year,
  level:this.level,
  status:"pending",
  marks:0
 };

 this.http.post("http://localhost:5000/api/faculty/awards",data)
 .subscribe(()=>{
   alert("Award submitted for admin approval");
 });

 }

 goBack(){
  window.history.back();
}

}
