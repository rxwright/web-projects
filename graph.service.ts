import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class GraphService {
  private apiUrl = 'http://localhost:8080/api/graph';
  
  constructor(private http: HttpClient) {}
  
  getNodes(): Observable<Node[]> {
    return this.http.get<Node[]>(`${this.apiUrl}/nodes`);
  }
  
  getEdges(): Observable<Edge[]> {
    return this.http.get<Edge[]>(`${this.apiUrl}/edges`);
  }
  
  startSearch(request: SearchRequest): Observable<string> {
    return this.http.post(`${this.apiUrl}/search/start`, request, {responseType: 'text'});
  }
  
  executeStep(): Observable<StepInfo> {
    return this.http.get<StepInfo>(`${this.apiUrl}/search/step`);
  }
  
  resetSearch(): Observable<string> {
    return this.http.post(`${this.apiUrl}/search/reset`, {}, {responseType: 'text'});
  }
}
