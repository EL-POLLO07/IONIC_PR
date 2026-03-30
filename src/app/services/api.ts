import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private url = 'http://localhost:3000/personas';

  constructor(private http: HttpClient) {}

  obtenerPersonas(): Observable<any[]> {
    return this.http.get<any[]>(this.url).pipe(
      catchError(this.handleError)
    );
  }

  agregarPersona(data: any): Observable<any> {
    return this.http.post(this.url, data).pipe(
      catchError(this.handleError)
    );
  }

  actualizarPersona(id: number, data: any): Observable<any> {
    return this.http.put(`${this.url}/${id}`, data).pipe(
      catchError(this.handleError)
    );
  }

  eliminarPersona(id: number): Observable<any> {
    return this.http.delete(`${this.url}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: any) {
    console.error('API Error:', error);
    return throwError(() => new Error('Error en la operación. Intenta nuevamente.'));
  }
}
