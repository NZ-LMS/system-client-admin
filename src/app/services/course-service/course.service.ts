import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {environment} from '../../../environments/environment.development';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  baseUrl = environment.baseUrl;

  constructor(private _http:HttpClient) { }

  createCourse(data: FormData):Observable<any>{
    return this._http.post(`${this.baseUrl}courses`,data);
  }

  getAll(searchText:string = ''):Observable<any>{
    const params = new HttpParams()
      .set("searchText",searchText)
    return this._http.get(`${this.baseUrl}courses`,{params})
  }

  updateCourse(data:FormData,courseId:string):Observable<any>{
    return this._http.put(`${this.baseUrl}courses/${courseId}`,data)
  }

  getById(courseId:string):Observable<any>{
    return this._http.get(`${this.baseUrl}courses/${courseId}`)
  }

  deleteCourse(courseId:string):Observable<any>{
    return this._http.delete(`${this.baseUrl}courses/${courseId}`)
  }
}
