// Component Class (create-bill.component.ts)
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardContent, MatCardHeader, MatCardModule, MatCardTitle } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSpinner } from '@angular/material/progress-spinner';
import { MatOption, MatSelectModule } from '@angular/material/select';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../core/services/auth.service';
import { BillService } from '../../../core/services/bill.service';
import { CartService } from '../../../core/services/cart.service';
import { OrderService } from '../../../core/services/Order.service';
import { BillDto } from '../../../shared/models/bill.model';

@Component({
  selector: 'app-create-bill',
  imports: [
    MatInputModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatCardContent,
    MatCardTitle,
    MatCardHeader,
    MatCardModule,
    CommonModule,
    MatOption,
    MatIcon,
    MatSpinner,
    MatCardModule,
    MatListModule,
    FormsModule,
    MatSelectModule
  ],
  templateUrl: './create-bill.component.html',
  styleUrls: ['./create-bill.component.css']
})

export class CreateBillComponent implements OnInit {
  billForm: FormGroup;
  selectedProducts: any[] = [];
  isLoading = false;
  orderId: string = '';
  cashierId: string = '';
  // paymentMethodOptions = ['CASH', 'CREDIT_CARD', 'DEBIT_CARD', 'MOBILE_PAYMENT'];
  paymentMethods = ['Cash', 'Credit Card', 'Debit Card', 'Mobile Payment'];

  constructor(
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
    this.orderId = params['orderId'];
    this.cashierId = params['cashierId'];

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
  // CreatedDate: new Date().toISOString()
};

console.log("Bill Payload:", billPayload);
// console.log('Bill Payload:', this.billForm.value);

  this.billService.generateReport(billPayload).subscribe({
    next: (res: any) => {
      console.log('Response from generateReport:', res);
      this.toastr.success('Bill generated successfully');
      // if (res.data) window.open(`http://localhost:5292${res.data}`, '_blank');
      this.router.navigate(['/order']);
    },
    error: (err) => {
      console.error(err);
      this.toastr.error('Error generating bill');
    }
  });
}





// ngOnInit(): void {
//     // Get params from navigation
//     this.route.queryParams.subscribe(params => {
//       this.orderId = params['orderId'];
//       this.cashierId = params['cashierId'];

//       if (this.orderId) {
//         this.loadOrder(this.orderId);
//       } else {
//         this.toastr.error('No order found!');
//         this.router.navigate(['/order']);
//       }
//     });
//   }

//   loadOrder(orderId: string) {
//   this.orderService.getOrderById(orderId).subscribe({
//     next: (order: any) => {
//       // Make sure to map order items
//       this.selectedProducts = order.orderItems.map((item: any) => ({
//         id: item.productId,
//         name: item.productName,   // optional
//         quantity: item.quantity,
//         unitPrice: item.unitPrice
//       }));

//       const total = this.selectedProducts.reduce(
//         (sum, p) => sum + p.unitPrice * p.quantity,
//         0
//       );
//       this.billForm.patchValue({ totalAmount: total });
//     },
//     error: (err) => {
//       console.error(err);
//       this.toastr.error('Failed to load order details');
//     }
//   });
// }

  // loadOrder(orderId: string) {
  //   this.orderService.getOrderById(orderId).subscribe({
  //     next: (order) => {
  //       this.selectedProducts = order.orderItems || [];
  //       const total = this.selectedProducts.reduce((sum, p) => sum + (p.unitPrice * p.quantity), 0);
  //       this.billForm.patchValue({ totalAmount: total });
  //     },
  //     error: (err) => {
  //       console.error(err);
  //       this.toastr.error('Failed to load order details');
  //     }
  //   });
  // }

  // onSubmit() {
  //   if (this.billForm.invalid || this.selectedProducts.length === 0) {
  //     this.toastr.warning('Fill all required fields and ensure products are loaded');
  //     return;
  //   }

  //   this.isLoading = true;

  //   const formData = new FormData();
  //   formData.append('CustomerName', this.billForm.value.customerName);
  //   formData.append('Email', this.billForm.value.email);
  //   formData.append('ContactNumber', this.billForm.value.contactNumber);
  //   formData.append('PaymentMethod', this.billForm.value.paymentMethod);
  //   formData.append('TotalAmount', this.billForm.value.totalAmount.toString());
  //   formData.append('CreatedBy', this.cashierId);   // 👈 cashier from params
  //   formData.append('OrderId', this.orderId);       // 👈 orderId from params

  //   // Optional: also send product details for backend reference
  //   const productDetail = this.selectedProducts.map(p => `${p.productName} x${p.quantity}`).join(', ');
  //   formData.append('ProductDetail', productDetail);

  //   this.billService.generateReport(formData).subscribe({
  //     next: (res: any) => {
  //       this.isLoading = false;
  //       this.toastr.success('Bill generated successfully');

  //       if (res.data) {
  //         window.open(`http://localhost:5292${res.data}`, '_blank');
  //       }

  //       this.router.navigate(['/order']);
  //     },
  //     error: (err) => {
  //       this.isLoading = false;
  //       console.error(err);
  //       this.toastr.error('Error generating bill');
  //     }
  //   });
  // }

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




// export class CreateBillComponent implements OnInit {
//   billForm: FormGroup;
//   selectedProducts: any[] = [];
//   isLoading = false;
  // paymentMethods = ['Cash', 'Credit Card', 'Debit Card', 'Mobile Payment'];


//   constructor(
//     private fb: FormBuilder,
//     private billService: BillService,
//     private cartService: CartService,
//     private snackBar: MatSnackBar,
//     private router: Router
//   ) {
//     this.billForm = this.fb.group({
//       customerName: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//        contactNumber: [
//         '',
//         [
//           Validators.required,
//           Validators.pattern(/^\+251[0-9]{9}$/), // Starts with +251 and 9 digits
//           // Validators.maxLength(13)
//           ]
//         ],


//       paymentMethod: ['Cash', Validators.required],
//       totalAmount: [0]
//     });
//   }

//   ngOnInit() {
//     this.selectedProducts = this.cartService.getCart();
//     this.updateTotal();
//   }

//   removeProduct(productId: number) {
//     this.cartService.removeProduct(productId);
//     this.selectedProducts = this.cartService.getCart();
//     this.updateTotal();
//   }
// onQuantityChange(event: Event, productId: number) {
//   const input = event.target as HTMLInputElement;
//   const quantity = Number(input.value);
//   this.updateQuantity(productId, quantity);
// }

//  updateQuantity(productId: number, value: string | number) {
//   const quantity = Number(value);
//   this.cartService.updateQuantity(productId, quantity);
//   this.selectedProducts = this.cartService.getCart();
//   this.updateTotal();
// }


  // updateTotal() {
  //   const total = this.cartService.getTotalAmount();
  //   this.billForm.patchValue({ totalAmount: total });
  // }

// onSubmit() {
//   if (this.billForm.invalid || this.selectedProducts.length === 0) {
//     this.snackBar.open('Fill all required fields and add at least one product', 'Close', { duration: 3000 });
//     return;
//   }

//   this.isLoading = true;

//   const formData = new FormData();
//   formData.append('CustomerName', this.billForm.value.customerName);
//   formData.append('Email', this.billForm.value.email);
//   formData.append('ContactNumber', this.billForm.value.contactNumber);
//   formData.append('PaymentMethod', this.billForm.value.paymentMethod);
//   formData.append('TotalAmount', this.billForm.value.totalAmount.toString());
//   formData.append('ProductDetail', JSON.stringify(this.selectedProducts));

//   // Append each product ID with the same key for binding as List<Guid> in backend
//   this.selectedProducts.forEach(p => {
//     formData.append('OrderId', p.id);  // ✅ same key repeated
//   });

//   this.billService.generateReport(formData).subscribe({
//     next: (res) => {
//       this.isLoading = false;
//       this.snackBar.open('Bill generated successfully', 'Close', { duration: 2000 });
//       this.router.navigate(['/bills']);
//     },
//     error: (err) => {
//       this.isLoading = false;
//       console.error(err);
//       this.snackBar.open('Error generating bill', 'Close', { duration: 3000 });
//     }
//   });
// }




// // onSubmit() {
// //   if (this.billForm.invalid || this.selectedProducts.length === 0) {
// //     this.snackBar.open('Fill all required fields and add at least one product', 'Close', { duration: 3000 });
// //     return;
// //   }

// //   this.isLoading = true;

// //   const billData = {
// //     CustomerName: this.billForm.value.customerName,
// //     Email: this.billForm.value.email,
// //     ContactNumber: this.billForm.value.contactNumber,
// //     PaymentMethod: this.billForm.value.paymentMethod,
// //     TotalAmount: this.billForm.value.totalAmount,
// //     ProductDetail: JSON.stringify(this.selectedProducts)
// //   };

// //   this.billService.generateReport(billData).subscribe({
// //     next: () => {
// //       this.isLoading = false;
// //       this.snackBar.open('Bill generated successfully', 'Close', { duration: 2000 });
// //       this.cartService.clearCart();
// //       this.router.navigate(['/bills']);
// //     },
// //     error: (err) => {
// //       this.isLoading = false;
// //       console.error(err);
// //       this.snackBar.open('Error generating bill', 'Close', { duration: 3000 });
// //     }
// //   });
// // }

// //   onSubmit() {
// //     if (this.billForm.invalid || this.selectedProducts.length === 0) {
// //       this.snackBar.open('Fill all required fields and add at least one product', 'Close', { duration: 3000 });
// //       return;
// //     }

// //     this.isLoading = true;

// //  const formData = new FormData();
// //   formData.append('CustomerName', this.billForm.value.customerName);
// //   formData.append('Email', this.billForm.value.email);
// //   formData.append('ContactNumber', this.billForm.value.contactNumber);
// //   formData.append('PaymentMethod', this.billForm.value.paymentMethod);
// //   formData.append('TotalAmount', this.billForm.value.totalAmount);
// //   formData.append('CreatedBy', this.billForm.value.createdBy);
// //   formData.append('ProductDetail', JSON.stringify(this.selectedProducts));


// //     this.billService.generateReport(formData).subscribe({
// //       next: (res) => {
// //         this.isLoading = false;
// //         this.snackBar.open('Bill generated successfully', 'Close', { duration: 2000 });
// //         this.cartService.clearCart();
// //         this.router.navigate(['/bills']);
// //       },
// //       error: () => {
// //         this.isLoading = false;
// //         this.snackBar.open('Error generating bill', 'Close', { duration: 3000 });
// //       }
// //     });
// //   }
//  allowOnlyDigitsWithPlus(event: KeyboardEvent): void {
//     const input = event.target as HTMLInputElement;
//     const isDigit = /[0-9]/.test(event.key);
//     const isPlus =
//       event.key === '+' &&
//       input.selectionStart === 0 &&
//       !input.value.includes('+');

//     if (!isDigit && !isPlus) {
//       event.preventDefault();
//     }
//   }
// }
























// export class CreateBillComponent implements OnInit {
//   billForm: FormGroup;
//   product: Products[] = [];
//   selectedProducts: Products[] = [];
//   paymentMethods = ['Cash', 'Credit Card', 'Debit Card', 'Mobile Payment'];
//   isLoading = false;

//   constructor(
//     private fb: FormBuilder,
//     private billService: BillService,
//     private snackBar: MatSnackBar,
//     private router: Router,
//     private productService: ProductService
//   ) {
//     this.billForm = this.fb.group({
//       name: ['', Validators.required],
//       email: ['', [Validators.required, Validators.email]],
//       contactNumber: ['', [Validators.required, Validators.pattern('^[0-9]*$'), Validators.maxLength(10)]],
//       paymentMethod: ['Cash', Validators.required],
//       productDetails: [[]],
//       totalAmount: [0]
//     });
//   }

//   ngOnInit(): void {
//     this.loadProduct();
//   }
// loadProduct(): void {
//   this.productService.getAll().subscribe(
//     (response: any) => {
//       this.product = response;
//     },
//     (error) => {
//       console.error(error);
//     }
//   );
// }
//   addProduct(product: Products): void {
//     const existingProduct = this.selectedProducts.find(p => p.id === product.id);
//     if (existingProduct) {
//       existingProduct.quantity++;
//       existingProduct.total = existingProduct.quantity * existingProduct.price;
//     } else {
//       this.selectedProducts.push({
//         ...product,
//         quantity: 1,
//         total: product.price
//       });
//     }
//     this.updateForm();
//   }

//   removeProduct(index: number): void {
//     this.selectedProducts.splice(index, 1);
//     this.updateForm();
//   }

//   updateQuantity(product: Products, quantity: number): void {
//     if (quantity < 1) {
//       quantity = 1;
//       product.quantity = quantity;
//     }
//     product.total = product.quantity * product.price;
//     this.updateForm();
//   }

//   updateForm(): void {
//     const totalAmount = this.selectedProducts.reduce((sum, product) => sum + product.total, 0);
//     this.billForm.patchValue({
//       productDetails: this.selectedProducts,
//       totalAmount: totalAmount
//     });
//   }

// //   onSubmit(): void {
// //   if (this.billForm.invalid || this.selectedProducts.length === 0) {
// //     this.snackBar.open('Please fill all required fields and add at least one product', 'Close', { duration: 3000 });
// //     return;
// //   }

// //   this.isLoading = true;

// //   const formData = new FormData();
// //   formData.append('CustomerName', this.billForm.value.customerName);
// //   formData.append('Email', this.billForm.value.email);
// //   formData.append('ContactNumber', this.billForm.value.contactNumber);
// //   formData.append('PaymentMethod', this.billForm.value.paymentMethod);
// //   formData.append('TotalAmount', this.billForm.value.totalAmount);
// //   formData.append('CreatedBy', this.billForm.value.createdBy);
// //   formData.append('ProductDetail', JSON.stringify(this.selectedProducts));

// //   this.billService.generateReport(formData).subscribe({
// //     next: (response) => {
// //       this.isLoading = false;
// //       this.snackBar.open('Bill generated successfully', 'Close', { duration: 2000 });
// //       this.router.navigate(['/bills']);
// //     },
// //     error: () => {
// //       this.isLoading = false;
// //       this.snackBar.open('Error generating bill', 'Close', { duration: 3000 });
// //     }
// //   });
// // }

//   onSubmit(): void {
//     if (this.billForm.invalid || this.selectedProducts.length === 0) {
//       this.snackBar.open('Please fill all required fields and add at least one product', 'Close', { duration: 3000 });
//       return;
//     }

//     this.isLoading = true;
//     const billData = {
//       ...this.billForm.value,
//       productDetail: JSON.stringify(this.billForm.value.productDetails)
//     };

//     this.billService.generateReport(billData).subscribe(
//       (response) => {
//         this.isLoading = false;
//         this.snackBar.open('Bill generated successfully', 'Close', { duration: 2000 });
//         this.router.navigate(['/bills']);
//       },
//       (error) => {
//         this.isLoading = false;
//         this.snackBar.open('Error generating bill', 'Close', { duration: 3000 });
//       }
//     );
//   }

//   allowOnlyTenDigits(event: KeyboardEvent): void {
//     const input = event.target as HTMLInputElement;
//     const isDigit = /[0-9]/.test(event.key);
//     if (!isDigit || input.value.length >= 10) {
//       event.preventDefault();
//     }
//   }
// }
