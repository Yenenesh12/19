import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
// import { ProductDto } from '../../shared/models/product.model';
import { ProductDTo } from '../../shared/models/product.model';
import { ResponseMessage } from '../../shared/models/user';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = `${environment.apiUrl}/Product`;

  constructor(private http: HttpClient) { }

 getAll(): Observable<ProductDTo[]> {
    return this.http.get<ProductDTo[]>(`${this.apiUrl}`);
  }
getById(id: string): Observable<any> {
  return this.http.get(`${this.apiUrl}/${id}`);
}
  add(CreateProductDto: FormData): Observable<ResponseMessage> {
    return this.http.post<ResponseMessage>(`${this.apiUrl}/add`, CreateProductDto);
  }

  update(formData: FormData): Observable<ResponseMessage> {
    return this.http.post<ResponseMessage>(`${this.apiUrl}/Update`, formData);
  }


  delete(id: string): Observable<ResponseMessage> {
    return this.http.delete<ResponseMessage>(`${this.apiUrl}/Delete/${id}`);
  }

  // addNewProduct(product: Product): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/addNewProduct`, product, { headers: this.getHeaders() });
  // }
    approveOrder(product: ApproveOrderDto): Observable<ResponseMessage> {
    return this.http.post<ResponseMessage>(`${this.apiUrl}/approveOrder`, product, );
  }

  // getAllProducts(): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/getAllProduct`, { headers: this.getHeaders() });
  // }

  // getProductsByCategory(categoryId: number): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/getProductByCategory/${categoryId}`, { headers: this.getHeaders() });
  // }

  // getProductById(id: number): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/getProductById/${id}`, { headers: this.getHeaders() });
  // }

  // updateProduct(product: Product): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/updateProduct`, product, { headers: this.getHeaders() });
  // }

  // deleteProduct(id: number): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/deleteProduct/${id}`, {}, { headers: this.getHeaders() });
  // }

  // updateProductStatus(product: Product): Observable<any> {
  //   return this.http.post(`${this.apiUrl}/updateProductStatus`, product, { headers: this.getHeaders() });
  // }
}



 interface ApproveOrderDto{
  id:number;
  customerId:string;
  price:number;
 }
