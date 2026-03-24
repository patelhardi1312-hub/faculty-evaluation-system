import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn:'root'
})
export class AdminService{

API="http://localhost:5000/api";

constructor(private http:HttpClient){}


// STUDENTS
getStudents(){
 return this.http.get<any[]>(this.API+"/students");
}

addStudent(data:any){
 return this.http.post(
  'http://localhost:5000/api/students',
  data
 );
}

deleteStudent(id:string){
 return this.http.delete(this.API+"/students/"+id);
}

updateStudent(id:string, data:any){
  return this.http.put(
    `http://localhost:5000/api/students/${id}`,
    data
  );
}




// FACULTY
getFaculty(){

return this.http.get<any[]>(
'http://localhost:5000/api/faculty'
);

}

addFaculty(data:any){
 return this.http.post(this.API+"/faculty",data);
}

deleteFaculty(id:string){
 return this.http.delete(this.API+"/faculty/"+id);
}

updateFaculty(id: string, data: any) {
  return this.http.put(`YOUR_API_URL/faculty/${id}`, data);
}




// FEEDBACK
getFeedback(){
 return this.http.get<any[]>(this.API+"/feedback/all");
}


// ⭐ ADMIN LOGIN
login(data:any){
 return this.http.post(this.API+"/admin/login",data);
}



}
