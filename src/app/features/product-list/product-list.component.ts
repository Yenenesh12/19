import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CategoryService } from '../../core/services/category.service';
import { CommonService } from '../../core/services/common.service';
import { ProductService } from '../../core/services/product.service';
import { CategoryDTO } from '../../shared/models/category.model';
import { ProductDTo, } from '../../shared/models/product.model';

@Component({
  selector: 'app-product-list',
  imports: [ReactiveFormsModule, FormsModule, CommonModule,],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: ProductDTo[] = [];
  filteredProducts: ProductDTo[] = [];
  pagedProducts: ProductDTo[] = [];
categories: CategoryDTO[] = [];
  searchTerm: string = '';
  currentPage: number = 1;
  pageSize: number = 5;  // number of items per page

  constructor(
    private productService: ProductService,
    private router: Router,
    private toastr: ToastrService,
    private commonService: CommonService,
    private categoryService:CategoryService
  ) {}

  ngOnInit(): void {
    this.categoryService.getAll().subscribe((cats) => {
    this.categories = cats;
    this.mapCategoryNames();
  });
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAll().subscribe(
      (res) => {
        this.products = res;
        this.filteredProducts = [...this.products];
        this.currentPage = 1;
        this.updatePagination();
      },
      (error) => {
        this.toastr.error('Failed to load products');
        console.error(error);
      }
    );
  }

  mapCategoryNames() {
  this.products = this.products.map(product => ({
    ...product,
    categoryName: this.categories.find(c => c.id === product.categoryId)?.name ?? 'Unknown'
  }));

  // Initialize filtered products for the table
  this.filteredProducts = [...this.products];
  this.updatePagination();
}

  // --- FILTER ---
  filterProducts(): void {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(product =>
        (product.name?.toLowerCase().includes(term)) ||
        (product.description?.toLowerCase().includes(term)) ||
        (product.categoryName?.toLowerCase().includes(term))
      );
    }

    this.currentPage = 1; // reset to first page
    this.updatePagination();
  }

  // --- PAGINATION ---
  updatePagination(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    this.pagedProducts = this.filteredProducts.slice(startIndex, startIndex + this.pageSize);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredProducts.length / this.pageSize);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagination();
    }
  }

  // --- OTHER METHODS ---
  getPhotoUrl(imageFile: string): string {
    return this.commonService.getImageFile(imageFile);
  }

  editProduct(id: string): void {
    this.router.navigate(['/products/edit', id]);
  }

  addNewProduct(): void {
    this.router.navigate(['products/add']);
  }

  deleteProduct(id: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.delete(id).subscribe(
        (response: any) => {
          this.toastr.success(response.message);
          this.loadProducts();
        },
        (error) => {
          this.toastr.error('Failed to delete product');
          console.error(error);
        }
      );
    }
  }

  toggleStatus(product: any): void {
    const newStatus = product.status === 'true' ? 'false' : 'true';
    const updatedProduct = { ...product, status: newStatus };

    this.productService.update(updatedProduct).subscribe(
      (response: any) => {
        this.toastr.success(response.message);
        this.loadProducts();
      },
      (error) => {
        this.toastr.error('Failed to update product status');
        console.error(error);
      }
    );
  }
}

// export class ProductListComponent implements OnInit {
//   products: any[] = [];
//   filteredProducts: any[] = [];
//   pagedProducts: any[] = [];
//   searchTerm: string = '';
//   // Pagination properties
//   currentPage: number = 1;
//   pageSize: number = 5;  // Show 5 items per page
//   // totalPages: number = 0;
// itemsPerPage: number = 5;
//   constructor(
//     private productService: ProductService,
//     private router: Router,
//     private toastr: ToastrService,
//     private commonService:CommonService
//   ) { }

//   ngOnInit(): void {
//     this.loadProducts();
//   }
//     loadProducts(): void {
//     this.productService.getAll().subscribe(
//       (res) => {
//       // this.products = res;
//         this.products = res;
//         this.filteredProducts = [...this.products];
//         this.updatePagination();
//       },
//       (error) => {
//         this.toastr.error('Failed to load products');
//         console.error(error);
//       }
//     );
//   }
//   get paginatedProducts(): ProductDTo[] {
//     const startIndex = (this.currentPage - 1) * this.itemsPerPage;
//     return this.products.slice(startIndex, startIndex + this.itemsPerPage);
//   }

//   // get totalPages(): number {
//   //   return Math.ceil(this.products.length / this.itemsPerPage);
//   // }

//   // goToPage(page: number): void {
//   //   if (page >= 1 && page <= this.totalPages) this.currentPage = page;
//   // }




//   // --- Filter products based on search term ---
// filterProducts(): void {
//   const term = this.searchTerm.trim().toLowerCase();

//   if (!term) {
//     this.filteredProducts = [...this.products];
//   } else {
//     this.filteredProducts = this.products.filter(product =>
//       (product.name?.toLowerCase().includes(term)) ||
//       (product.description?.toLowerCase().includes(term)) ||
//       (product.categoryName?.toLowerCase().includes(term))
//     );
//   }

//   this.currentPage = 1; // Reset to first page after filtering
//   this.updatePagination();
// }

// // --- Pagination methods ---
// updatePagination(): void {
//   const startIndex = (this.currentPage - 1) * this.pageSize;
//   this.pagedProducts = this.filteredProducts.slice(startIndex, startIndex + this.pageSize);
// }

// get totalPages(): number {
//   return Math.ceil(this.filteredProducts.length / this.pageSize);
// }

// nextPage(): void {
//   if (this.currentPage < this.totalPages) {
//     this.currentPage++;
//     this.updatePagination();
//   }
// }

// previousPage(): void {
//   if (this.currentPage > 1) {
//     this.currentPage--;
//     this.updatePagination();
//   }
// }

// goToPage(page: number): void {
//   if (page >= 1 && page <= this.totalPages) {
//     this.currentPage = page;
//     this.updatePagination();
//   }
// }


//   getDisplayEnd(): number {
//     return Math.min(this.currentPage * this.pageSize, this.filteredProducts.length);
//   }
//   getPhotoUrl(imageFile: string): string {
//     return this.commonService.getImageFile(imageFile);
//   }
//   // Existing methods remain unchanged
//   editProduct(id: string): void {
//     this.router.navigate(['/products/edit', id]);
//   }

//   addNewProduct(): void {
//     this.router.navigate(['products/add']);
//   }

//   deleteProduct(id: string): void {
//     if (confirm('Are you sure you want to delete this product?')) {
//       this.productService.delete(id).subscribe(
//         (response: any) => {
//           this.toastr.success(response.message);
//           this.loadProducts();
//         },
//         (error) => {
//           this.toastr.error('Failed to delete product');
//           console.error(error);
//         }
//       );
//     }
//   }

//   toggleStatus(product: any): void {
//     const newStatus = product.status === 'true' ? 'false' : 'true';
//     const updatedProduct = { ...product, status: newStatus };

//     this.productService.update(updatedProduct).subscribe(
//       (response: any) => {
//         this.toastr.success(response.message);
//         this.loadProducts();
//       },
//       (error) => {
//         this.toastr.error('Failed to update product status');
//         console.error(error);
//       }
//     );
//   }
// }
