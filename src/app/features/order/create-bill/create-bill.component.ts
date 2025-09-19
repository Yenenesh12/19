import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardContent, MatCardHeader, MatCardModule, MatCardTitle } from '@angular/material/card';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSpinner } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../core/services/auth.service';
import { BillService } from '../../../core/services/bill.service';
import { CartService } from '../../../core/services/cart.service';
import { OrderService } from '../../../core/services/Order.service';
import { BillDto } from '../../../shared/models/bill.model';

@Component({
  selector: 'app-create-bill',
  standalone: true,
  imports: [CommonModule,MatInputModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatCardContent,
    MatCardTitle,
    MatCardHeader,
    MatCardModule,
    CommonModule,
    MatIcon,
    MatSpinner,
    MatCardModule,
    MatListModule,
    FormsModule,
    MatSelectModule, ReactiveFormsModule, MatButtonModule, MatInputModule, MatDialogModule],
  templateUrl: './create-bill.component.html',
  styleUrls: ['./create-bill.component.css'],

})
export class CreateBillComponent {


  onBillCreated() {
    this.dialogRef.close('success');
  }

  onCancel() {
    this.dialogRef.close();
  }
   billForm: FormGroup;
  selectedProducts: any[] = [];
  isLoading = false;
  orderId: string = '';
  cashierId: string = '';
  paymentMethods = ['Cash', 'Credit Card', 'Debit Card', 'Mobile Payment'];

  constructor(
     @Inject(MAT_DIALOG_DATA) public data: { orderId: string, cashierId: string },
    private dialogRef: MatDialogRef<CreateBillComponent>,
    private fb: FormBuilder,
    private billService: BillService,
    private toastr: ToastrService,
    private cartService: CartService,
    private router: Router,
    private orderService: OrderService,
    private authService: AuthService,
    private route: ActivatedRoute

  ) {
    this.billForm = this.fb.group({
      customerName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      contactNumber: ['', Validators.required],
      paymentMethod: ['CASH', Validators.required],
      totalAmount: [0, Validators.required]
    });
  }

  ngOnInit(): void {
  this.route.queryParams.subscribe(params => {
    this.orderId = this.data.orderId;
    this.cashierId = this.data.cashierId;

    if (this.orderId) {
      this.loadOrder(this.orderId);
    } else {
      this.toastr.error('No order found!');
      this.router.navigate(['/order']);
    }
  });
}

loadOrder(orderId: string) {
  this.orderService.getOrderById(orderId).subscribe({
    next: (order) => {
      this.selectedProducts = order.orderItems || [];
      console.log("Res", order);
      console.log("Selected Product ", this.selectedProducts)
      const total = this.selectedProducts.reduce(
        (sum, p) => sum + (p.unitPrice * p.quantity),
        0
      );
      this.billForm.patchValue({ totalAmount: total });
    },
    error: (err) => {
      console.error(err);
      this.toastr.error('Failed to load order details');
    }
  });
}

onSubmit() {
  if (this.billForm.invalid || this.selectedProducts.length === 0) {
    this.toastr.warning('Fill all required fields and ensure products are loaded');
    return;
  }

  const productDetail = this.selectedProducts
    .map(p => `${p.productName} x${p.quantity}`)
    .join(', ');

 const billPayload: BillDto = {
  OrderId: this.orderId as unknown as string,
  CreatedBy: this.cashierId as unknown as string,
  CustomerName: this.billForm.value.customerName,
  Email: this.billForm.value.email,
  ContactNumber: this.billForm.value.contactNumber,
  PaymentMethod: this.billForm.value.paymentMethod,
  TotalAmount: +this.billForm.value.totalAmount,
  ProductDetail: productDetail,
};

  this.billService.generateReport(billPayload).subscribe({
    next: (res: any) => {
      this.toastr.success('Bill generated successfully');
      this.router.navigate(['/order']);
    },
    error: (err:any) => {
      console.error(err);
      this.toastr.error('Error generating bill');
    }
  });
}


  allowOnlyDigitsWithPlus(event: KeyboardEvent): void {
    const input = event.target as HTMLInputElement;
    const isDigit = /[0-9]/.test(event.key);
    const isPlus =
      event.key === '+' &&
      input.selectionStart === 0 &&
      !input.value.includes('+');

    if (!isDigit && !isPlus) {
      event.preventDefault();
    }
  }

  removeProduct(productId: number) {
    this.cartService.removeProduct(productId);
    this.selectedProducts = this.cartService.getCart();
    this.updateTotal();
  }
onQuantityChange(event: Event, productId: number) {
  const input = event.target as HTMLInputElement;
  const quantity = Number(input.value);
  this.updateQuantity(productId, quantity);
}

 updateQuantity(productId: number, value: string | number) {
  const quantity = Number(value);
  this.cartService.updateQuantity(productId, quantity);
  this.selectedProducts = this.cartService.getCart();
  this.updateTotal();
}
  updateTotal() {
    const total = this.cartService.getTotalAmount();
    this.billForm.patchValue({ totalAmount: total });
  }
}
