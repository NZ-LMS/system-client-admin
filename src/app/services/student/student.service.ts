import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
// import { RequestStudentDTO } from '../../dto/request-student-dto';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private baseUrl = environment.baseUrl + 'students';

  constructor(private http: HttpClient) {}

  // Get all students with search, pagination
  // public getAllStudents(searchText: string, page: number, size: number): Observable<any> {
  //   const params = new HttpParams()
  //     .set('searchText', searchText)
  //     .set('page', page)
  //     .set('size', size);
  //   return this.http.get(`${this.baseUrl}`, { params });
  // }

  public getAllStudents(
    searchText: string = '',
    courseId: string = '',
    intakeId: string = '',
    page: number = 0,
    size: number = 10
  ): Observable<any> {
    let params = new HttpParams()
      .set('searchText', searchText)
      .set('courseId', courseId)
      .set('intakeId', intakeId)
      .set('page', page)
      .set('size', size);

    return this.http.get(`${this.baseUrl}/search`, { params });
  }


  // Get student by ID
  public getStudentById(studentId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/by-id/${studentId}`);
  }

  // Get students by intake ID with pagination
  public getStudentsByIntake(intakeId: string, page: number, size: number): Observable<any> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size);
    return this.http.get(`${this.baseUrl}/by-intake/${intakeId}`, { params });
  }

  // Get active student count
  public getActiveStudentCount(): Observable<any> {
    return this.http.get(`${this.baseUrl}/active-student-count`);
  }

  // Create student
  // public createStudent(dto: RequestStudentDTO): Observable<any> {
  //   return this.http.post(`${this.baseUrl}`, dto);
  // }

  // Update student
  // public updateStudent(studentId: string, dto: RequestStudentDTO): Observable<any> {
  //   return this.http.put(`${this.baseUrl}`, dto, {
  //     params: new HttpParams().set('studentId', studentId)
  //   });
  // }

  // Delete student
  public deleteStudent(studentId: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${studentId}`);
  }


  // ✅ Get non-paid students list (paginated)
  public getNonPaidStudentsList(
    searchText: string = '',
    page: number = 0,
    size: number = 10
  ): Observable<any> {
    const params = new HttpParams()
      .set('searchText', searchText)
      .set('page', page)
      .set('size', size);

    return this.http.get(`${this.baseUrl}/non-paid-students/list`, { params });
  }

}
