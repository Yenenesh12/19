import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CategoryService } from '../../core/services/category.service';
import { CommonService } from '../../core/services/common.service';

@Component({
  selector: 'app-category-list',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent implements OnInit {
  categories: any[] = [];
  filteredCategories: any[] = [];

  // Pagination
  currentPage: number = 1;
  pageSize: number = 5;   // ✅ matches your HTML
  totalPages: number = 1;

  searchTerm: string = '';

  constructor(
    private categoryService: CategoryService,
    private router: Router,
    private toastr: ToastrService,
    private commonService: CommonService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (res) => {
        this.categories = res;
        this.filteredCategories = [...this.categories];
        this.calculateTotalPages();
      },
      error: () => {
        this.toastr.error('Failed to load categories');
      }
    });
  }

  filterCategories(): void {
    if (!this.searchTerm) {
      this.filteredCategories = [...this.categories];
    } else {
      this.filteredCategories = this.categories.filter(c =>
        c.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    this.currentPage = 1;
    this.calculateTotalPages();
  }

  get pagedCategories() {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    return this.filteredCategories.slice(startIndex, startIndex + this.pageSize);
  }

  calculateTotalPages() {
    this.totalPages = Math.ceil(this.filteredCategories.length / this.pageSize) || 1;
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  previousPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  getPhotoUrl(file: string): string {
    return this.commonService.getImageFile(file);
  }

  addNewCategory() {
    this.router.navigate(['/categories/add']);
  }

  editCategory(id: string) {
    this.router.navigate(['/categories/edit', id]);
  }

  deleteCategory(id: string) {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categoryService.delete(id).subscribe({
        next: (res: any) => {
          this.toastr.success(res.message);
          this.loadCategories();
        },
        error: () => {
          this.toastr.error('Failed to delete category');
        }
      });
    }
  }
}
