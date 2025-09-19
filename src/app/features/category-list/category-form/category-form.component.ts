import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CategoryService } from '../../../core/services/category.service';
import { CommonService } from '../../../core/services/common.service';

@Component({
  selector: 'app-category-form',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css']
})
export class CategoryFormComponent implements OnInit {
  categoryForm: FormGroup;
  isEditMode = false;
  categoryId: string | null = null;
  submitted = false;
  loading = false;
  imagePreview: string | ArrayBuffer | null = null;
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService,
    private commonService:CommonService
  ) {
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
      imageFile: [null, Validators.required]  // ✅ Matches template
    });
  }

ngOnInit(): void {
  this.route.params.subscribe(params => {
  if (params['id']) {
    this.isEditMode = true;
    this.categoryId = params['id']; // this is already a string
    this.loadCategory(this.categoryId!);
  }
});

}

loadCategory(id: string) {
  this.categoryService.getById(id).subscribe({
    next: (res: any) => {
      this.categoryForm.patchValue({
        name: res.name
      });
      this.imagePreview = this.commonService.getImageFile(res.imageUrl);
    },
    error: () => {
      this.toastr.error('Failed to load category');
    }
  });
}

  getPhotoUrl(photo: string): string {
    return this.commonService.getImageFile(photo);
  }

  get f() {
    return this.categoryForm.controls;
  }

onSubmit(): void {
  this.submitted = true;
  if (this.categoryForm.invalid) return;

  let formData = new FormData();

  if (this.selectedFile) {
    formData.append('imageFile', this.selectedFile);
  }

  formData.append('name', this.categoryForm.get('name')?.value);

  if (this.isEditMode && this.categoryId) {
    // Include the ID in the form data for update
    formData.append('id', this.categoryId);
  }

  this.loading = true;

  if (this.isEditMode) {
    // Call update (POST) for edit
    this.categoryService.update(formData).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.toastr.success(res.message || 'Category updated successfully.');
          this.router.navigate(['/categories']);
        } else {
          this.toastr.error(res.message || 'Category update failed.');
        }
        this.loading = false;
      },
      error: () => {
        this.toastr.error('An error occurred while updating category.');
        this.loading = false;
      }
    });
  } else {
    // Call add for new category
    this.categoryService.add(formData).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.toastr.success(res.message || 'Category added successfully.');
          this.router.navigate(['/categories']);
        } else {
          this.toastr.error(res.message || 'Category add failed.');
        }
        this.loading = false;
      },
      error: () => {
        this.toastr.error('An error occurred while adding category.');
        this.loading = false;
      }
    });
  }
}


  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;

      // Validate file type
      const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        this.categoryForm.get('imageFile')?.setErrors({ invalidType: true });
        this.imagePreview = null;
        return;
      }

      // Preview
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

    // ngOnInit(): void {
  //   this.route.params.subscribe(params => {
  //     if (params['id']) {
  //       this.isEditMode = true;
  //       this.categoryId = +params['id'];
  //       this.loadCategory(this.categoryId);
  //     }
  //   });
  // }

  // loadCategory(id: number): void {
  //   this.categoryService.getAll().subscribe(
  //     (response: any) => {
  //       const category = response.find((c: any) => c.id === id);
  //       if (category) {
  //         this.categoryForm.patchValue({
  //           name: category.name
  //         });
  //       }
  //     },
  //     (error) => {
  //       this.toastr.error('Failed to load category');
  //       console.error(error);
  //     }
  //   );
  // }

  // onSubmit(): void {
  //   if (this.categoryForm.invalid) {
  //     this.categoryForm.markAllAsTouched();
  //     return;
  //   }

  //   const categoryData = this.categoryForm.value;

  //   if (this.isEditMode && this.categoryId) {
  //     categoryData.id = this.categoryId;
  //     this.categoryService.updateCategory(categoryData).subscribe(
  //       (response: any) => {
  //         this.toastr.success(response.message);
  //         this.router.navigate(['/categories']);
  //       },
  //       (error) => {
  //         this.toastr.error('Failed to update category');
  //         console.error(error);
  //       }
  //     );
  //   } else {
  //     this.categoryService.addNewCategory(categoryData).subscribe(
  //       (response: any) => {
  //         this.toastr.success(response.message);
  //         this.router.navigate(['/categories']);
  //       },
  //       (error) => {
  //         this.toastr.error('Failed to add category');
  //         console.error(error);
  //       }
  //     );
  //   }
  // }
}
