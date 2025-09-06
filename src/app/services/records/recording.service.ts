import {Injectable} from '@angular/core';
import {environment} from '../../../environments/environment.development';
import {HttpClient, HttpEvent, HttpParams} from '@angular/common/http';
import {Observable} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  baseUrl = environment.baseUrl + 'lecture-records';

  constructor(private _http: HttpClient) {
  }

  public loadAll(intakeId: any, lessonId: any): Observable<any> {
    let params = new HttpParams();
    params = params.append('lessonId', lessonId);
    params = params.append('intakeId', intakeId);
    return this._http.get(this.baseUrl + "/user/record-list",
      {params: params})
  }

  create(formData: FormData): Observable<HttpEvent<any>> {
    return this._http.post<any>(this.baseUrl + "/trainer/create", formData);
  }

  deleteRecording(recordingId:string):Observable<any>{
    return this._http.delete(`${this.baseUrl}/trainer/delete/`+recordingId)
  }

  changeDownloadOption(recordId:any):Observable<any>{
    return this._http.patch<any>(`${this.baseUrl}/change-download-option/${recordId}`,{})
  }

}
