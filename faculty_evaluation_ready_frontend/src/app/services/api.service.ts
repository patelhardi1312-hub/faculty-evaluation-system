// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class Api {
  
// }


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:3000'; // backend later

  constructor(private http: HttpClient) {}

  submitEvaluation(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/evaluation`, data);
  }
  getAllFeedback(): Observable<any> {
  return this.http.get(`${this.baseUrl}/feedback`);
}


}
