import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  imports:[CommonModule,FormsModule],
  templateUrl:'./admin-login.component.html',
  styleUrls:['./admin-login.component.css']
})
export class AdminLoginComponent {

  username='';
  password='';
  error='';

  constructor(
    private adminService:AdminService,
    private router:Router
  ){}

  login(){

  this.adminService.login({
    username: this.username,
    password: this.password
  })
  .subscribe({

    next: (res:any) => {

      alert("Login Successful ✅");

      // ✅ REDIRECT TO DASHBOARD
      this.router.navigate(['/admin-dashboard']);

    },

    error: (err) => {

      alert(err.error?.message || "Invalid Admin Login ❌");

    }

  });

}

  }
