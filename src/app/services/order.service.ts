import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Order,
  OrderStatus,
  PaymentMethod,
  OrderRequest,
  OrderDishRequest
} from '../models';
import { CartItem } from './cart.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

     apiUrl = "https://comanda-digital-4c2x.onrender.com/api/comanda-digital";


  constructor(private http: HttpClient) {}

  placeOrder(
    cartItems: CartItem[],
    paymentMethod: PaymentMethod,
    paymentDetails: any,
    observation?: string
  ): Observable<Order> {
    const orderDishRequests: OrderDishRequest[] = cartItems.map(item => ({
      dishId: item.dish.id,
      quantity: item.quantity
    }));

    const orderRequest: OrderRequest = {
      items: orderDishRequests,
      paymentMethod,
      status: OrderStatus.PENDING,
      paymentDetails,
      observation
    };

    return this.http.post<Order>(this.apiUrl, orderRequest);
  }

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl);
  }

  getOrderById(id: string | number): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/${id}`);
  }

  updateOrderStatus(id: string | number, status: OrderStatus): Observable<Order> {
    return this.http.put<Order>(
      `${this.apiUrl}/${id}/status`,
      null,
      { params: { status: status as unknown as string } }
    );
  }

  deleteOrder(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
