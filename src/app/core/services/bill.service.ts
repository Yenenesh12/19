import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { BillDto } from '../../shared/models/bill.model';
import { ResponseMessage } from '../../shared/models/user';

@Injectable({
  providedIn: 'root'
})
export class BillService {
  private apiUrl = `${environment.apiUrl}/Bill`;

  constructor(private http: HttpClient) { }

  generateReport(billPayload: BillDto): Observable<ResponseMessage> {
    return this.http.post<ResponseMessage>(`${this.apiUrl}/generate`, billPayload);
  }

  // getPdf(uuid: string): Observable<Blob> {
  //   return this.http.post(`${this.apiUrl}/getPdf`, { uuid }, { responseType: 'blob' });
  // }
getPdf(fileName: string): Observable<Blob> {
  return this.http.get(`${this.apiUrl}/download/${fileName}`, {
    responseType: 'blob'
  });
}

  getBills(token: string | null): Observable<BillDto[]> {
    // const headers = new HttpHeaders({
    //   'Content-Type': 'application/json',
    //   'authorization': `Bearer ${token}`
    // });

    return this.http.get<BillDto[]>(`${this.apiUrl}/getBills`, );
  }


  deleteBill(id: number): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/deleteBill/${id}`, {});
  }
}
