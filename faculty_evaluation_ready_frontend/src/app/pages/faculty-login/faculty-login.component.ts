import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
 selector:'app-faculty-login',
 standalone:true,
 imports:[CommonModule,FormsModule],
 templateUrl:'./faculty-login.component.html',
 styleUrls:['./faculty-login.component.css']
})
export class FacultyLoginComponent{

 username="";
 password="";
 errorMessage="";

 constructor(private router:Router){}

 login(){

  // ⭐ 3 STATIC FACULTY LOGIN
  const facultyData:any = {
    hardi:{password:"hardi123", name:"Prof. Hardi Patel", dept:"Artificial Intelligence"},
    neel:{password:"neel123", name:"Prof. Neel Sanghvi", dept:"Data Science"},
    suhani:{password:"suhani123", name:"Prof. Suhani Shah", dept:"Advance Machine Learning"},
    arvind:{password:"arvind123", name:"Prof. Arvind Meghani", dept:"Full Stack"},
    asha:{password:"asha123", name:"Prof. Asha Jain", dept:"Cross Platform"},
    elvish:{password:"elvish123", name:"Prof. Elvish Rao", dept:"Data Warehouse"},
  };

  const user = facultyData[this.username];

  if(user && user.password === this.password){

    // save login
    localStorage.setItem("facultyUser", JSON.stringify({
      username:this.username,
      name:user.name,
      dept:user.dept
    }));

    // go dashboard
    this.router.navigate(['/faculty-dashboard']);

  }else{
    this.errorMessage="Invalid username or password";
  }

 }

}
