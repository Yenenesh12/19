// src/app/core/services/order.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CreateOrderDTO, OrderDTO, OrderDTO1, UpdateOrderStatusDTO } from '../../shared/models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = `${environment.apiUrl}/Order`;

  constructor(private http: HttpClient) {}

  createOrder(order: CreateOrderDTO): Observable<any> {
    return this.http.post(`${this.apiUrl}/CreateOrder/create`, order);
  }

  getOrderById(id: string): Observable<OrderDTO> {
    return this.http.get<OrderDTO>(`${this.apiUrl}/GetOrder/${id}`);
  }

  getAllOrders(): Observable<OrderDTO[]> {
    return this.http.get<OrderDTO[]>(`${this.apiUrl}/GetAllOrders`);
  }
  GetOrdersForChef(): Observable<OrderDTO1[]> {
    return this.http.get<OrderDTO1[]>(`${this.apiUrl}/GetOrdersForChef`);
  }

  updateOrderStatus(id: string, dto: UpdateOrderStatusDTO): Observable<any> {
    return this.http.put(`${this.apiUrl}/UpdateOrderStatus/${id}/status`, dto);
  }

  deleteOrder(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/DeleteOrder/${id}`);
  }
}
