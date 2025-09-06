import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RequestLessonAssignmentDTO } from '../../dto/request-lesson-assignment-dto';


@Injectable({
  providedIn: 'root'
})
export class LessonAssignmentService  {
  private baseUrl = environment.baseUrl + 'assignments';

  constructor(private http: HttpClient) {}

  // Create a new assignment
  public createAssignment(lessonId: string,intakeId:string, dto: RequestLessonAssignmentDTO): Observable<any> {
    const params = new HttpParams()
      .set('lessonId',lessonId)
      .set('intakeId',intakeId)
    return this.http.post(`${this.baseUrl}`, dto,{params});
  }

  // Update an assignment
  public updateAssignment(assignmentId: string, dto: RequestLessonAssignmentDTO): Observable<any> {
    return this.http.put(`${this.baseUrl}/${assignmentId}`, dto);
  }

  // Change assignment status
  public changeAssignmentStatus(statusType: string, assignmentId: string): Observable<any> {
    const params = new HttpParams()
      .set('statusType', statusType)
      .set('assignmentId', assignmentId);
    return this.http.patch(`${this.baseUrl}`, null, { params });
  }

  // Delete assignment
  public deleteAssignment(assignmentId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${assignmentId}`);
  }

  // Get all assignments by lessonId with pagination
  public getAllAssignments(lessonId: string, intakeId:string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('lessonId', lessonId)
      .set('intakeId',intakeId)
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}/all`, { params });
  }

  // Get assignment by ID
  public getAssignmentById(assignmentId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${assignmentId}`);
  }
}
