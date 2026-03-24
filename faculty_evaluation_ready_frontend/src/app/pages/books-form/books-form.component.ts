import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
 selector:'app-books-form',
 standalone:true,
 imports:[FormsModule,CommonModule],
 templateUrl:'./books-form.component.html'
})
export class BooksFormComponent{

 title='';
 type='';
 year='';
 role='';

 constructor(private http:HttpClient){}

 submit(){

 const faculty:any = localStorage.getItem("facultyUser");
 const f = JSON.parse(faculty);

 const data={
  faculty:f.username,
  title:this.title,
  type:this.type,
  year:this.year,
  role:this.role,
  status:"pending",
  marks:0
 };

 this.http.post("http://localhost:5000/api/faculty/books",data)
 .subscribe(()=>{
   alert("Book/workshop submitted for approval");
 });

 }

 goBack(){
  window.history.back();
}

}
