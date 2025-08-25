import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class ClienteService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:4001/api/cliente';


  getClient(): Observable<any> {
      const token = localStorage.getItem('token');

  const headers = new HttpHeaders({
    'Authorization': `Bearer ${token}`
  });

  return this.http.get(this.apiUrl, { headers });
  }
}