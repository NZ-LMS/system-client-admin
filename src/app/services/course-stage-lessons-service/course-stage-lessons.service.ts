import { Injectable } from '@angular/core';
import {environment} from '../../../environments/environment.development';
import {HttpClient, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CourseStageLessonsService {

  baseUrl = environment.baseUrl + 'course-stage-contents'
  baseUrlStatus = environment.baseUrl + 'statuses'

  constructor(private _http:HttpClient) { }

  createLesson(data:FormData):Observable<any>{
    const obj = {
      title:data.get('title'),
      description:data.get('description'),
      courseStageId:data.get('courseStageId')
    }
    return this._http.post(`${this.baseUrl}`,obj)
  }
  updateLesson(data:FormData,lessonId:any):Observable<any>{
    const obj = {
      title:data.get('title'),
      description:data.get('description'),
      courseStageId:data.get('courseStageId'),
      status:data.get('status')
    }
    return this._http.put(`${this.baseUrl}/${lessonId}`,obj)
  }
  deleteLesson(lessonId:string):Observable<any>{
    return this._http.delete(`${this.baseUrl}/${lessonId}`)
  }
  getAll(stageId:string,page:number = 0,size:number = 0):Observable<any>{
    const params = new HttpParams()
      .set('page',page)
      .set('size',size)
    return this._http.get(`${this.baseUrl}/course-stage/${stageId}`,{params})
  }

  changeActiveStatus(lessonId:string):Observable<any>{
    return this._http.patch(`${this.baseUrl}/change-status/${lessonId}`,null)
  }

  allStatus():Observable<any>{
    return this._http.get(`${this.baseUrlStatus}/lessons`)
  }
}
