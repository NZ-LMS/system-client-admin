import {Injectable} from '@angular/core';
import {environment} from '../../../environments/environment.development';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FailedRequestService {
  baseUrl = environment.baseUrl + "assignment-failed-request"

  constructor(private Http: HttpClient) {
  }

  getAllRequestByCourseAndIntake(courseId:string,intake:string,searchText:string,page:number,size:number): Observable<any> {
    const params = new HttpParams()
      .set('courseId',courseId)
      .set('intakeId',intake)
      .set('searchText',searchText)
      .set('page',page)
      .set('size',size)
    return this.Http.get(`${this.baseUrl}/get-all-requests-by-course-and-intake`,{params})
  }

  changeStatus(requestId:string):Observable<any>{
    return this.Http.patch(`${this.baseUrl}/${requestId}`,null)
  }
}
