import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HttpClientModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  showFaculty=false;

  fid='';
  fpass='';

  enrollment = '';
  password = '';
  errorMessage = '';
  isLoading = false;

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  loginStudent() {

    this.errorMessage = '';

    if (!this.enrollment || !this.password) {
      this.errorMessage = "Please enter enrollment & password";
      return;
    }

    this.isLoading = true;

    // 🔥 CALL BACKEND
    this.http.post<any>('http://localhost:5000/api/students/login', {
      enrollment: this.enrollment,
      password: this.password
    }).subscribe({

      next: (res) => {

        this.isLoading = false;
        localStorage.setItem("student",JSON.stringify(res.student))

        
        if(res.success){
          this.router.navigate(['/home']);
        }
        else{
          this.errorMessage = res.message;
        }
      },

      error: () => {
        this.isLoading = false;
        this.errorMessage = "Server not responding";
      }

    });
  }

 
goFacultyLogin(){
  this.router.navigate(['/faculty-login']);
}


}
