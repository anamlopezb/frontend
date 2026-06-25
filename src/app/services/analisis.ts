import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AnalisisService {

  private apiUrl = 'http://localhost:8080/analizar';

  constructor(private http: HttpClient) {}

  analizarArchivo(file: File): Observable<any> {

    const formData = new FormData();
    formData.append('archivo', file);

    return this.http.post(this.apiUrl, formData);
  }
}

