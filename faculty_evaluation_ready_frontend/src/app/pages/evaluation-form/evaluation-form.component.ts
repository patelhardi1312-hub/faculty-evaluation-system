import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-evaluation-form',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './evaluation-form.component.html',
  styleUrls: ['./evaluation-form.component.css']
})
export class EvaluationFormComponent {

  facultyName = '';
  enrollment = '';


  facultyFullNames:any = {

    suhani:"Prof. Suhani Shah",
    neel:"Prof. Neel Sanghvi",
    hardi:"Prof. Hardi Patel",
    arvind:"Prof. Arvind Meghani",
    asha:"Prof. Asha Jain",
    "elvish rao":"Prof. Elvish Rao"

  };

  q1 = 0;
  q2 = 0;
  q3 = 0;
  q4 = 0;
  q5 = 0;
  q6 = 0;

  comment = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {
    this.enrollment = localStorage.getItem('enrollment') || '';

    this.route.params.subscribe(p => {

this.facultyName = decodeURIComponent(p['name']);

if(!this.facultyName){
alert("Faculty missing!");
this.router.navigate(['/home']);
}

});


  }

  // ⭐ rating click
  rate(question:number, value:number){
    if(question===1) this.q1=value;
    if(question===2) this.q2=value;
    if(question===3) this.q3=value;
    if(question===4) this.q4=value;
    if(question===5) this.q5=value;
    if(question===6) this.q6=value;
  }

  // ⭐ average
  get average(){
    const arr=[this.q1,this.q2,this.q3,this.q4,this.q5,this.q6];
    if(arr.includes(0)) return 0;
    return arr.reduce((a,b)=>a+b)/6;
  }

  // ⭐ SUBMIT (WORKING)
  submit(){

    if(this.average===0){
      alert("Please rate all questions ⭐");
      return;
    }

    const data = {
      enrollment:this.enrollment, 
      facultyName: this.facultyFullNames[this.facultyName] 
              || this.facultyName,

      q1:this.q1,
      q2:this.q2,
      q3:this.q3,
      q4:this.q4,
      q5:this.q5,
      q6:this.q6,
      average:this.average,
      comment:this.comment
    };

    this.http.post('http://localhost:5000/api/feedback',data)
    .subscribe({
      next:()=>{
        alert("Feedback Submitted ✅");

        // ⭐ GO BACK TO HOME
        this.router.navigate(['/home']);
      },
      error:()=>{
        alert("Server Error ❌");
      }
    });

  }

}
