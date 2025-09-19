import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DashboardDto } from '../../shared/models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = `${environment.apiUrl}/dashboard`;
  private api= environment.apiUrl;
  constructor(private http: HttpClient) { }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

 getDashboard(period: 'day' | 'week' | 'month' | 'year'): Observable<DashboardDto> {
    const params = new HttpParams().set('period', period);
    return this.http.get<DashboardDto>(`${this.api}/Dashboard/dashboard?period=${period}`, { params });
  }
}
