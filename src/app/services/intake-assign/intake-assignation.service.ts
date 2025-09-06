import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RequestInstructorIntakeAssignationDTO } from '../../dto/request-instructor-intake-assignation-dto';


@Injectable({
  providedIn: 'root'
})
export class IntakeAssignationService {
  private baseUrl = environment.baseUrl + 'intake-assignations';

  constructor(private http: HttpClient) {}

  // Get all intake assignations with search text and pagination
  public getAllAssignations(searchText: string, pageNumber: number, pageSize: number): Observable<any> {
    const params = new HttpParams()
      .set('searchText', searchText)
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);
    return this.http.get(`${this.baseUrl}`, { params });
  }

  // Create new intake assignation
  public assignIntakeToInstructor(dto: RequestInstructorIntakeAssignationDTO): Observable<any> {
    return this.http.post(`${this.baseUrl}`, dto);
  }

  // Update existing intake assignation
  public updateAssignation(
    instructorId: string,
    intakeId: string,
    dto: RequestInstructorIntakeAssignationDTO
  ): Observable<any> {
    return this.http.put(`${this.baseUrl}/${instructorId}/${intakeId}`, dto);
  }

  // Delete intake assignation
  public deleteAssignation(instructorId: string, intakeId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${instructorId}/${intakeId}`);
  }
}
