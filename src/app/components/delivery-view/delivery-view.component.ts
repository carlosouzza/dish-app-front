import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Order, OrderStatus } from '../../models';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-delivery-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delivery-view.component.html',
  styleUrls: ['./delivery-view.component.css']
})
export class DeliveryViewComponent implements OnInit {

  // Observable para pedidos prontos para entrega
  orders$!: Observable<Order[]>;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadReadyOrders();
  }

  loadReadyOrders(): void {
    this.orders$ = this.orderService.getOrders().pipe(
      map(orders => orders.filter(order => 
        order.status === OrderStatus.READY_FOR_DELIVERY
      ))
    );
  }

  confirmDelivery(order: Order): void {
    this.orderService.updateOrderStatus(order.id, OrderStatus.DELIVERED)
      .subscribe({
        next: () => {
          console.log(`Pedido ${order.id} marcado como entregue`);
          this.loadReadyOrders(); // recarrega a lista
        },
        error: err => {
          console.error('Erro ao confirmar entrega:', err);
        }
      });
  }

  translateStatus(status: OrderStatus): string {
    switch (status) {
      case OrderStatus.PENDING: return 'Pendente';
      case OrderStatus.IN_PREPARATION: return 'Em Preparo';
      case OrderStatus.READY_FOR_DELIVERY: return 'Pronto para Entrega';
      case OrderStatus.DELIVERED: return 'Entregue';
      case OrderStatus.CANCELED: return 'Cancelado';
      default: return String(status);
    }
  }
}
