// change-password.component.ts
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../core/services/user.service';
import { ChangePasswordDto, ResponseMessage } from '../../shared/models/user';

@Component({
  selector: 'app-change-password',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './change-password.component.html',
  styleUrls: ['./change-password.component.css']
})
export class ChangePasswordComponent implements OnInit {
  form!: FormGroup;
  message: string = '';
  error: string = '';
  loading: boolean = false;

  constructor(private fb: FormBuilder, private userService: UserService) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      oldPassword: ['', [Validators.required, Validators.minLength(6)]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordsMatch });
  }

  // Custom validator to check if new password and confirm password match
  passwordsMatch(group: FormGroup) {
    const newPass = group.get('newPassword')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return newPass === confirm ? null : { mismatch: true };
  }

  submit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.message = '';
    this.error = '';

    const dto: ChangePasswordDto = this.form.value;

    this.userService.changePassword(dto).subscribe({
      next: (res: ResponseMessage) => {
        this.message = res.message || 'Password changed successfully';
        this.form.reset();
        this.form.markAsPristine();
        this.form.markAsUntouched();
        this.loading = false;
      },
      error: (err: any) => {
        this.error = err?.error?.message || 'Something went wrong';
        this.loading = false;
      }
    });
  }
}





//   changePasswordForm!: FormGroup;
//   submitted = false;
//   loading = false;

//   constructor(
//     private formBuilder: FormBuilder,
//     private userService: UserService,
//     private toastr: ToastrService
//   ) { }

//   ngOnInit(): void {
//     this.initializeForm();
//   }

//   initializeForm(): void {
//     this.changePasswordForm = this.formBuilder.group({
//       oldPassword: ['', Validators.required],
//       newPassword: ['', [Validators.required, Validators.minLength(6)]],
//       confirmPassword: ['', Validators.required]
//     }, { validator: this.passwordMatchValidator() });
//   }

//   passwordMatchValidator(): ValidatorFn {
//     return (control: AbstractControl): { [key: string]: boolean } | null => {
//       const newPassword = control.get('newPassword');
//       const confirmPassword = control.get('confirmPassword');

//       if (newPassword?.value !== confirmPassword?.value) {
//         confirmPassword?.setErrors({ mustMatch: true });
//         return { mustMatch: true };
//       }
//       return null;
//     };
//   }

//   get f() {
//     return this.changePasswordForm.controls;
//   }

//   onSubmit(): void {
//     this.submitted = true;

//     if (this.changePasswordForm.invalid) {
//       return;
//     }

//     this.loading = true;
//     this.userService.changePassword(
//       this.changePasswordForm.value.oldPassword,
//       this.changePasswordForm.value.newPassword
//     ).pipe(
//       finalize(() => this.loading = false)
//     ).subscribe({
//       next: () => {
//         this.toastr.success('Password changed successfully');
//         this.changePasswordForm.reset();
//         this.submitted = false;
//       },
//       error: (error) => {
//         this.toastr.error(error.error?.message || 'Failed to change password');
//       }
//     });
//   }
// }
