import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../services/order.service';
import { Order, OrderStatus } from '../../models';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-orders.component.html',
  styleUrls: ['./admin-orders.component.css']
})
export class AdminOrdersComponent implements OnInit {

  orders: Order[] = [];

  // se precisar de lista de filtros, use enum, não texto em português
  availableStatuses: OrderStatus[] = [
    OrderStatus.PENDING,
    OrderStatus.IN_PREPARATION,
    OrderStatus.READY_FOR_DELIVERY,
    OrderStatus.DELIVERED,
    OrderStatus.CANCELED
  ];

  // mapa para exibir no select / tabela
  statusLabels: Record<OrderStatus, string> = {
    [OrderStatus.PENDING]: 'Pendente',
    [OrderStatus.IN_PREPARATION]: 'Em Preparo',
    [OrderStatus.READY_FOR_DELIVERY]: 'Pronto para Retirada',
    [OrderStatus.DELIVERED]: 'Entregue',
    [OrderStatus.CANCELED]: 'Cancelado'
  };

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getOrders().subscribe({
      next: orders => this.orders = orders,
      error: err => console.error(err)
    });
  }

  // exemplo de atualização: SEM usar 'Cancelado' literal
  cancelOrder(order: Order): void {
    this.orderService.updateOrderStatus(order.id, OrderStatus.CANCELED)
      .subscribe({
        next: () => this.loadOrders(),
        error: err => console.error(err)
      });
  }

  translateStatus(status: OrderStatus): string {
    return this.statusLabels[status] ?? String(status);
  }
}
