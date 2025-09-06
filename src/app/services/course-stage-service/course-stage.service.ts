import {Injectable} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {environment} from '../../../environments/environment.development';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CourseStageService {

  baseUrl = environment.baseUrl;

  constructor(private _http: HttpClient) {
  }

  createStage(data: FormData): Observable<any> {
    let obj = {
      title: data.get('title'),
      description: data.get('description'),
      courseId: data.get('courseId'),
      courseContentType: data.get('courseContentType'),
    }
    return this._http.post(`${this.baseUrl}course-stages`, obj)
  }

  updateStage(data: FormData, stageId: string): Observable<any> {
    const obj = {
      title: data.get('title'),
      description: data.get('description'),
      courseId: data.get('courseId'),
      courseContentType: data.get('courseContentType'),
    }
    return this._http.put(`${this.baseUrl}course-stages/${stageId}`, obj)
  }

  getAll(courseId: string, contentType: string, page: number = 0, size: number = 0): Observable<any> {
    const params = new HttpParams()
      .set('courseId', courseId)
      .set('courseContentTypeId', contentType)
      .set('page', page)
      .set('size', size)
    return this._http.get(`${this.baseUrl}course-stages`, {params})
  }

  getAllTypes(): Observable<any> {
    return this._http.get(`${this.baseUrl}course-content-types`)
  }

  deleteStage(stageId: string): Observable<any> {
    return this._http.delete(`${this.baseUrl}course-stages/${stageId}`)
  }

  public getAllStagesAndData(courseId:string):Observable<any>{
    return this._http.get(`${this.baseUrl}course-stages/all-stages/${courseId}`)

  }

  public getAllStagesAndDataAuthenticated(courseId:string):Observable<any>{
    return this._http.get(`${this.baseUrl}course-stages/all-stages-for-authenticated/${courseId}`)

  }
}
