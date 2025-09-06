import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {RequestIntakeDTO} from '../../dto/request-intake-dto';


@Injectable({
  providedIn: 'root'
})
export class IntakeService {
  private baseUrl = environment.baseUrl + 'intakes';

  constructor(private http: HttpClient) {}

  // Get all intakes with pagination
  // public getAllIntakes(page: number, size: number): Observable<any> {
  //   const params = new HttpParams()
  //     .set('pageNumber', page)
  //     .set('pageSize', size);
  //   return this.http.get(`${this.baseUrl}`, { params });
  // }
  // Get all intakes by courseId with pagination

  public getAllIntakes(courseId: string, instructorId:string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('courseId', courseId)
      .set('instructorId', instructorId)
      .set('page', page)
      .set('size', size);

    return this.http.get(`${this.baseUrl}`, { params });
  }


  // Get intake by ID
  public getIntakeById(intakeId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/${intakeId}`);
  }

  // Create new intake
  public createIntake(dto: RequestIntakeDTO): Observable<any> {
    return this.http.post(`${this.baseUrl}`, dto);
  }

  // Update intake by ID
  public updateIntake(intakeId: string, dto: RequestIntakeDTO): Observable<any> {
    return this.http.put(`${this.baseUrl}/${intakeId}`, dto);
  }

  // Delete intake by ID
  public deleteIntake(intakeId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${intakeId}`);
  }

  // Change intake status
  public changeIntakeStatus(intakeId: string): Observable<any> {
    return this.http.patch(`${this.baseUrl}/change-status/${intakeId}`, null);
  }

  public getAllIntakesForStudent(courseId: string = '', studentId:string): Observable<any> {
    const params = new HttpParams()
      .set('courseId', courseId)
      .set('studentId', studentId)

    return this.http.get(`${this.baseUrl}/student`, { params });
  }
}
