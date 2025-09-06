import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {environment} from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class CountryServiceService {

  private apiUrl = environment.countryApiUrl

  constructor(private http: HttpClient) {}

  getCountries():Observable<any> {
    return this.http.get(`${this.apiUrl}/all`);
  }
  getCountryByCode(code:any):Observable<any>{
    return this.http.get(`${this.apiUrl}/alpha/${code}`)
  }
}
