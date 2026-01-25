import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Order, OrderStatus } from '../../models';

@Component({
  selector: 'app-motoboy-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './motoboy-management.component.html',
  styleUrls: ['./motoboy-management.component.css']
})
export class MotoboyManagementComponent implements OnInit {

  orders: Order[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe(orders => {
      // CORRIGIDO: usa apenas enums válidos
      this.orders = orders.filter(order => 
        order.status === OrderStatus.READY_FOR_DELIVERY
      );
    });
  }

  // CORRIGIDO: pega pedidos prontos para entrega
  takeOrder(orderId: string): void {
    this.orderService.updateOrderStatus(orderId, OrderStatus.READY_FOR_DELIVERY)
      .subscribe(() => {
        this.loadOrders();
      });
  }

  // CORRIGIDO: marca como entregue
  markAsDelivered(orderId: string): void {
    this.orderService.updateOrderStatus(orderId, OrderStatus.DELIVERED)
      .subscribe(() => {
        this.loadOrders();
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
