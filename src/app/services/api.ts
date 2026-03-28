import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private url = 'http://localhost:3000/personas';

  constructor(private http: HttpClient) {}

  obtenerPersonas() {
    return this.http.get(this.url);
  }

  agregarPersona(data: any) {
    return this.http.post(this.url, data);
  }
}