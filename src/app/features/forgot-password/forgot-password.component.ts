import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule,ReactiveFormsModule,RouterLink],
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent implements OnInit {
  forgotPasswordForm!: FormGroup;
  submitted = false;
  loading = false;

  constructor(
    private formBuilder: FormBuilder,
    // private userService: UserService,
    private toastr: ToastrService,
    private authService: AuthService
  ) { }

  ngOnInit() {
    this.forgotPasswordForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  get f() {
    return this.forgotPasswordForm.controls;  // `forgotPasswordForm` is assumed to be your form group
  }
onSubmit() {
    this.submitted = true;

    if (this.forgotPasswordForm.invalid) return;

    this.loading = true;
    const email = this.forgotPasswordForm.value.email;

    this.authService.forgotPassword(email).subscribe({
      next: (res) => {
        this.toastr.success(res.message || 'Password reset  sent to your email.');
        this.loading = false;
        this.forgotPasswordForm.reset();
        this.submitted = false;
      },
      error: (err) => {
        this.toastr.error(err.error?.message || 'Failed to send reset password.');
        this.loading = false;
      }
    });
  }

  // onSubmit(): void {
  //   this.submitted = true;

  //   if (this.f['email'].invalid) {
  //     return;
  //   }

  //   this.loading = true;
  //   // this.userService.forgotPassword(this.f['email'].value).subscribe(
  //   //   () => {
  //   //     this.toastr.success('Password sent to your email if account exists');
  //   //     this.loading = false;
  //   //   },
  //   //   error => {
  //   //     this.toastr.error('Failed to process forgot password request');
  //   //     this.loading = false;
  //   //   }
  //   // );
  // }

  }

