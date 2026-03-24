import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
  imports:[CommonModule,RouterModule],
  
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})

export class HomeComponent {
showProfile = false;

student:any;

ngOnInit(){

const data = localStorage.getItem("student");

if(data){
this.student = JSON.parse(data);
}

}
  constructor(private router:Router){}

  faculties = [
    {id:1, name:'Prof. Suhani Shah', subject:'Advance Machine Learning', color:'#e7cfd4'},
    {id:2, name:'Prof. Neel Sanghvi', subject:'Data Science', color:'#cfdad4'},
    {id:3, name:'Prof. Hardi Patel', subject:'Artificial Intelligence', color:'#e8dcc7'},
    {id:4, name:'Prof. Arvind Meghani', subject:'Full Stack', color:'#cfdbe6'},
    {id:5, name:'Prof. Asha Jain', subject:'Cross Platform', color:'#d7cde2'},
    {id:6, name:'Prof. Elvish Rao', subject:'Data Warehouse', color:'#cfe1e6'},
  ];

  toggleProfile(){
  this.showProfile = !this.showProfile;
}

  goHome() {
    this.router.navigate(['/home']);
  }

 logout(){

localStorage.removeItem("student");

this.router.navigate(['/login']);

}
  
  selectFaculty(id:string,name:string,dept:string){

 localStorage.setItem("selectedFaculty",
  JSON.stringify({id,name,dept})
 );

 this.router.navigate(['/login']);
}

  openFaculty(){
    this.router.navigate(['/evaluation']);
  }
}
