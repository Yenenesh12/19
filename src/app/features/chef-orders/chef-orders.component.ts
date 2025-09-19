import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatIcon } from '@angular/material/icon';
import { MatSpinner } from '@angular/material/progress-spinner';
import { ToastrService } from 'ngx-toastr';
import { OrderService } from '../../core/services/Order.service';
import { OrderDTO1, UpdateOrderStatusDTO } from '../../shared/models/order.model';

@Component({
  selector: 'app-chef-orders',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatSpinner,MatIcon,MatDivider],
  templateUrl: './chef-orders.component.html',
  styleUrls: ['./chef-orders.component.css']
})
export class ChefOrdersComponent implements OnInit {
  pendingOrders: OrderDTO1[] = [];
  loading = false;

  constructor(
    private orderService: OrderService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadOrders();
  }

 loadOrders() {
  this.loading = true;
  this.orderService.GetOrdersForChef().subscribe({
    next: (orders) => {
      // Filter only pending
      this.pendingOrders = orders.filter(o => o.status === 'Pending');

      this.loading = false;
    },
    error: (err) => {
      console.error(err);
      this.toastr.error('Failed to load orders');
      this.loading = false;
    }
  });
}


  markAsDistributed(order: OrderDTO1) {
    const updateDto: UpdateOrderStatusDTO = { status: 'Distributed' };
    this.orderService.updateOrderStatus(order.orderID, updateDto).subscribe({
      next: () => {
        this.toastr.success(`Order ${order.orderID} marked as Distributed ✅`);
        this.loadOrders(); // Refresh list
      },
      error: (err) => {
        console.error(err);
        this.toastr.error('Failed to update order');
      }
    });
  }
}
