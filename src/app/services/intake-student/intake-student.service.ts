import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class IntakeStudentService {
  private baseUrl = environment.baseUrl + 'intakes';

  constructor(private http: HttpClient) {}

  public getAllIntakesForStudent(courseId: string = '', studentId: string): Observable<any> {
    let params = new HttpParams().set('studentId', studentId);
    if (courseId) params = params.set('courseId', courseId);

    return this.http.get(`${this.baseUrl}/student`, { params });
  }
}
