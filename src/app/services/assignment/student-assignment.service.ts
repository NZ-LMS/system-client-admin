import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentAssignmentService {
  private baseUrl = environment.baseUrl + 'student-assignment';

  constructor(private http: HttpClient) {}

  // public getAllCompletedAssignments(studentId: string, page: number, size: number): Observable<any> {
  //   const params = new HttpParams()
  //     .set('studentId', studentId)
  //     .set('page', page)
  //     .set('size', size);
  //
  //   return this.http.get(`${this.baseUrl}/get-all-completed-assignments`, { params });
  // }

  // Get assignment by student ID and assignment ID
  public getAssignmentByStudentAndAssignmentId(studentId: string, assignmentId: string): Observable<any> {
    const params = new HttpParams()
      .set('studentId', studentId)
      .set('assignmentId', assignmentId);

    return this.http.get(`${this.baseUrl}`, { params });
  }

  // Get all completed assignments with marks for a student
  public getAllCompletedAssignments(
    studentId: string,
    intakeId: string,
    contentTypeId: string,
    page: number,
    size: number
  ): Observable<any> {
    const params = new HttpParams()
      .set('studentId', studentId)
      .set('intakeId', intakeId)
      .set('contentTypeId', contentTypeId)
      .set('page', page)
      .set('size', size);

    return this.http.get(`${this.baseUrl}/get-all-completed-assignments`, { params });
  }
}
