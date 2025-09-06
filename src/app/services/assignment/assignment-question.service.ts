import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RequestAssignmentQuestionDTO } from '../../dto/request-assignment-question-dto';

@Injectable({
  providedIn: 'root'
})
export class AssignmentQuestionService {
  private baseUrl = environment.baseUrl + 'assignment-questions';

  constructor(private http: HttpClient) {}

  // Create assignment question
  public createAssignmentQuestion(assignmentId: string, dto: RequestAssignmentQuestionDTO): Observable<any> {
    return this.http.post(`${this.baseUrl}/${assignmentId}`, dto);
  }

  // Update assignment question
  public updateAssignmentQuestion(questionId: string, dto: RequestAssignmentQuestionDTO): Observable<any> {
    return this.http.put(`${this.baseUrl}/${questionId}`, dto);
  }

  // Get all questions by assignmentId with pagination
  public getAllQuestionsByAssignmentId(assignmentId: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('assignmentId', assignmentId)
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}/all`, { params });
  }

  // Get question by ID
  public getQuestionById(questionId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${questionId}`);
  }

  // Delete question by ID
  public deleteAssignmentQuestion(questionId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${questionId}`);
  }
}
