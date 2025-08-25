// import { HttpClient, HttpHeaders } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { Observable } from 'rxjs';
// import { Response } from '../models/response';
// import { Cliente } from '../models/cliente';

// const httpOption = {
//   // este es un encabezado para hacer un post
//   headers: new HttpHeaders({
//     'Content-Type': 'application/json'
//   })
// }

// @Injectable({
//   providedIn: 'root'
// })
// export class ApiclienteService {
 
//   url: string = 'https://localhost:7108/api/Cliente';

//   constructor(private _http: HttpClient ) { }

//   getCliente(): Observable<Response> {
//     return this._http.get<Response>(this.url);
//   }

//   add(cliente: Cliente): Observable<Response>{
//     return this._http.post<Response>(this.url, cliente, httpOption);
//   }

//   edit(cliente: Cliente): Observable<Response>{
//     return this._http.put<Response>(this.url, cliente, httpOption);
//   }

//   delete(id: number): Observable<Response>{
//     return this._http.delete<Response>(`${this.url}/${id}`);
//   }
// }
