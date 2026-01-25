import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Order, OrderStatus } from '../../models';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-kitchen-order-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kitchen-order-management.component.html',
  styleUrls: ['./kitchen-order-management.component.css']
})
export class KitchenOrderManagementComponent implements OnInit {

  // lista de pedidos para a cozinha
  orders$!: Observable<Order[]>;

  // expõe o enum para o template (HTML)
  OrderStatus = OrderStatus;

  // controla loading por pedido
  updatingStatus: { [key: string]: boolean } = {};

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orders$ = this.orderService.getOrders().pipe(
      // só mostra pedidos pendentes ou em preparo, se quiser
      map(orders =>
        orders.filter(order =>
          order.status === OrderStatus.PENDING ||
          order.status === OrderStatus.IN_PREPARATION
        )
      )
    );
  }

  updateStatus(order: Order, newStatus: OrderStatus): void {
    const idKey = String(order.id);
    this.updatingStatus[idKey] = true;

    this.orderService.updateOrderStatus(order.id, newStatus).subscribe({
      next: () => {
        this.updatingStatus[idKey] = false;
        this.loadOrders();
      },
      error: err => {
        console.error('Erro ao atualizar status:', err);
        this.updatingStatus[idKey] = false;
      }
    });
  }

  getNextStatus(currentStatus: OrderStatus): OrderStatus | null {
    if (currentStatus === OrderStatus.PENDING) {
      return OrderStatus.IN_PREPARATION;
    }
    if (currentStatus === OrderStatus.IN_PREPARATION) {
      return OrderStatus.READY_FOR_DELIVERY;
    }
    return null;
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
