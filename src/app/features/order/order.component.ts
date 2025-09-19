import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { NgbModal, NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { OrderService } from '../../core/services/Order.service';
import { AuthService } from '../../core/services/auth.service';
import { CartService } from '../../core/services/cart.service';
import { CategoryService } from '../../core/services/category.service';
import { CommonService } from '../../core/services/common.service';
import { ProductService } from '../../core/services/product.service';
import { CategoryDTO } from '../../shared/models/category.model';
import { CreateBillComponent } from './create-bill/create-bill.component';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule,MatCardModule ,MatButtonModule,NgbModalModule],
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {

 products: any[] = [];
  categories: CategoryDTO[] = [];
  selectedCategory: string = 'All';
  filteredProducts: any[] = [];
  loading: boolean = true;

  constructor(
    private productService: ProductService,
    private toastr: ToastrService,
    private modalService: NgbModal,
    private categoryService: CategoryService,
    private commonService: CommonService,
    public cartService: CartService,
    private router: Router,
    private authService: AuthService,
    private orderService: OrderService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.productService.getAll().subscribe({
      next: (res) => {
        this.products = Array.isArray(res) ? res : [];
        // build categories from products (id + name) and dedupe by id
        const map = new Map<string, string>();
        this.products.forEach(p => {
          if (p.categoryId) {
            map.set(p.categoryId, p.categoryName ?? 'Uncategorized');
          }
        });
        const catsFromProducts = Array.from(map.entries()).map(([id, name]) => ({ id, name }));
        // always include "All" as first option
        // this.categories = [{ id: 'All', name: 'All' }, ...catsFromProducts];

        this.filteredProducts = [...this.products];
        this.loading = false;
        console.log('API response:', res);
      },
      error: (err) => {
        this.toastr.error('Failed to load products');
        console.error(err);
        this.loading = false;
      }
    });
  }

  loadCategories(): void {
    // If your categoryService returns a proper list of categories (with id/name), prefer it.
    this.categoryService.getAll().subscribe({
      next: (res: any[]) => {
        if (Array.isArray(res) && res.length > 0) {
          // ensure it has id/name shape, then set categories (with All)
          this.categories = [{ id: 'All', name: 'All' }, ...res];
        }
        console.log('Categories:', res);
      },
      error: () => {
        // fallback already built from products — just show toast
        this.toastr.error('Failed to load categories (fallback to product categories)');
      }
    });
  }

  filterByCategory(categoryId: string): void {
    this.selectedCategory = categoryId;
    if (categoryId === 'All') {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(p => p.categoryId === categoryId);
    }
  }
  // filterByCategory(category: string): void {
  //   this.selectedCategory = category;
  //   if (category === 'All') {
  //     this.filteredProducts = [...this.products];
  //   } else {
  //     this.filteredProducts = this.products.filter(p => p.categoryName === category);
  //   }
  // }
  getPhotoUrl(imageFile: string): string {
    return this.commonService.getImageFile(imageFile);
  }
addToCart(product: any) {
    this.cartService.addProduct(product);
    this.toastr.success(`${product.name} added to cart`);
  }

  // goToCheckout() {
  //   if (this.cartService.getCart().length === 0) {
  //     this.toastr.warning('No products in cart');
  //     return;
  //   }
  //   this.router.navigate(['/bills/create']);
  // }
goToCheckout() {
  const cart = this.cartService.getCart();
  if (cart.length === 0) {
    this.toastr.warning('No products in cart');
    return;
  }
  const cashierId = this.authService.getUserId(); // get cashier from auth
  if (!cashierId) {
    this.toastr.error('Cashier not found. Please login again.');
    console.log('Stored userId:', this.authService.getUserId());
    return;
  }
  const orderPayload = {
    createdBy: cashierId,
    paymentMethod: 'Cash',
    items: cart.map(p => ({ productId: p.id, quantity: p.quantity || 1 }))
  };

  this.orderService.createOrder(orderPayload).subscribe({
    next: (res: any) => {
      const orderId = res.data;
      this.dialog.open(CreateBillComponent, {
        width: '1200px',
        height:'1000px',
        data: { orderId, cashierId }
      }).afterClosed().subscribe(result => {
        if (result === 'success') {
          this.toastr.success('Bill created successfully');
        }
      });
      // this.router.navigate(['/bills/create'], { queryParams: { orderId, cashierId } });
    },
    error: (err) => {
      console.error(err);
      this.toastr.error('Failed to create order');
    }
  });
}
// submit() {
//   const cartItems = this.cartService.getCart();

//   if (!cartItems || cartItems.length === 0) {
//     this.toastr.warning('No products in cart');
//     return;
//   }

//   const cashierId = this.authService.getUserId();
//   if (!cashierId) {
//     this.toastr.error('User not logged in. Please log in again.');
//     this.router.navigate(['/login']); // or wherever your login is
//     return;
//   }

//   const orderPayload = {
//     createdBy: cashierId,   // 👈 cashier from AuthService
//     paymentMethod: "Cash",  // you can later make this selectable (Cash, Card, etc.)
//     items: cartItems.map(item => ({
//       productId: item.id,
//       quantity: item.quantity
//     }))
//   };

//   console.log("Order Payload:", orderPayload);

//   this.orderService.createOrder(orderPayload).subscribe({
//     next: (res) => {
//       this.toastr.success('Order created successfully');
//       this.cartService.clearCart();
//       this.router.navigate(['/orders']);
//     },
//     error: (err) => {
//       this.toastr.error('Failed to create order');
//       console.error('Order error:', err);
//     }
//   });
// }




  submit(){

  }

}
