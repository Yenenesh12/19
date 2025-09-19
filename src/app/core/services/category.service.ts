import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CategoryDTO } from '../../shared/models/category.model';
import { ResponseMessage } from '../../shared/models/user';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private apiUrl = `${environment.apiUrl}/Category`;

  constructor(private http: HttpClient) { }




 getAll(): Observable<CategoryDTO[]> {
    return this.http.get<CategoryDTO[]>(`${this.apiUrl}/GetAll`);
  }
getById(id: string): Observable<any> {
  return this.http.get(`${this.apiUrl}/GetById/${id}`);
}

  add(CreateCategoryDto: FormData): Observable<ResponseMessage> {
    return this.http.post<ResponseMessage>(`${this.apiUrl}/Add`, CreateCategoryDto);
  }

  update(formData: FormData): Observable<ResponseMessage> {
    return this.http.post<ResponseMessage>(`${this.apiUrl}/Update`, formData);
  }

  delete(id: string): Observable<ResponseMessage> {
    return this.http.delete<ResponseMessage>(`${this.apiUrl}/Delete/${id}`);
  }







  // private getHeaders(): HttpHeaders {
  //   const token = localStorage.getItem('token');
  //   return new HttpHeaders({
  //     'Authorization': `Bearer ${token}`,
  //     'Content-Type': 'application/json'
  //   });
  // }

  // addNewCategory(category: Category): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/addNewCategory`, category, { headers: this.getHeaders() });
  // }

  // getAllCategories(): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/GetAllCategory`, { headers: this.getHeaders() });
  // }
  // deleteCategory(id: number): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/deleteCategory/${id}`, {}, { headers: this.getHeaders() });
  // }

  // updateCategory(category: Category): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/updateCategory`, category, { headers: this.getHeaders() });
  // }
}
