import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

import { Observable } from 'rxjs';
import { Phone } from '../models/phone';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) {}

  // Example: get phone list
  getPhones() : Observable<Phone[]>{
    return this.http.get<Phone[]>(`${this.baseUrl}/${environment.list}`);
  }
  addPhones(phone: Phone): Observable<Phone> {
    return this.http.post<Phone>(`${environment.baseUrl}/${environment.add}`, phone);
  }


  
  updatePhones(phone: Phone): Observable<Phone> {
    return this.http.post<Phone>(`${environment.baseUrl}/${environment.update}`, phone);
  }

   deletePhones(phoneIDs: string): Observable<any> {
    const url = `${environment.baseUrl}/${environment.delete}${phoneIDs}`;
    return this.http.post(url, {});
  }

}