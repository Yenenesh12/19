import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CategoryService } from '../../../core/services/category.service';
import { CommonService } from '../../../core/services/common.service';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  isEditMode = false;
  productId: string | null = null;
  categories: any[] = [];
  submitted = false;
  loading = false;
  imagePreview: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    public router: Router,
    private toastr: ToastrService,
    private commonService: CommonService
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      categoryId: ['', Validators.required],
      imageFile: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCategories();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.productId = params['id'];
        this.loadProductById(this.productId!);
      }
    });
  }

  get f() {
    return this.productForm.controls;
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (res: any) => {
        this.categories = res;
      },
      error: () => {
        this.toastr.error('Failed to load categories');
      }
    });
  }

  loadProductById(id: string): void {
    this.productService.getById(id).subscribe({
      next: (res: any) => {
        this.productForm.patchValue({
          name: res.name,
          description: res.description,
          price: res.price,
          categoryId: res.categoryId
        });

        // Preview existing image
        this.imagePreview = this.commonService.getImageFile(res.imageUrl);

        // Remove required validator for image if editing
        this.productForm.get('imageFile')?.clearValidators();
        this.productForm.get('imageFile')?.updateValueAndValidity();
      },
      error: () => {
        this.toastr.error('Failed to load product');
      }
    });
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      // Validate image type
      const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        this.productForm.get('imageFile')?.setErrors({ invalidType: true });
        this.imagePreview = null;
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.productForm.invalid) return;

    const formData = new FormData();
    formData.append('name', this.productForm.get('name')?.value);
    formData.append('description', this.productForm.get('description')?.value);
    formData.append('price', this.productForm.get('price')?.value);
    formData.append('categoryId', this.productForm.get('categoryId')?.value);

    if (this.selectedFile) {
      formData.append('imageFile', this.selectedFile);
    }

    // If editing, include ID
    if (this.isEditMode && this.productId) {
      formData.append('id', this.productId);
    }

    this.loading = true;

    const request$ = this.isEditMode
      ? this.productService.update(formData)
      : this.productService.add(formData);

    request$.subscribe({
      next: (res: any) => {
        if (res.success) {
          this.toastr.success(res.message || (this.isEditMode ? 'Product updated.' : 'Product added.'));
          this.router.navigate(['/products']);
        } else {
          this.toastr.error(res.message || 'Operation failed.');
        }
        this.loading = false;
      },
      error: () => {
        this.toastr.error('An error occurred.');
        this.loading = false;
      }
    });
  }
}
