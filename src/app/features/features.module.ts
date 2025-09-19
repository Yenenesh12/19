import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { BrowserModule } from '@angular/platform-browser';
import { NgChartsModule } from 'ng2-charts';
import { HomeComponent } from '../features/home/home.component';
import { AdminContactComponent } from './admin-contact/admin-contact.component';
import { UsersComponent } from './admin/users/users.component';
import { BillListComponent } from './bill-list/bill-list.component';
import { CreateBillComponent } from './bill-list/create-bill/create-bill.component';
import { CategoryFormComponent } from './category-list/category-form/category-form.component';
import { CategoryListComponent } from './category-list/category-list.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ContactComponent } from './contact/contact.component';
import { CreateBankAccountComponent } from './create-bank-account/create-bank-account.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { LoginComponent } from './login/login.component';
import { CartModalComponent } from './order/cart-modal/cart-modal.component';
import { OrderComponent } from './order/order.component';
import { ProductFormComponent } from './product-list/product-form/product-form.component';
import { SignupComponent } from './signup/signup.component';
import { ChefOrdersComponent } from './chef-orders/chef-orders.component';
import { AboutPageComponent } from './about-page/about-page.component';



@NgModule({
  declarations: [

    ContactComponent,
    AdminContactComponent,
    CartModalComponent,
DashboardComponent,
LoginComponent,
SignupComponent,
    ProductFormComponent,
    UsersComponent,
    ChangePasswordComponent,
    ForgotPasswordComponent,
    CategoryListComponent,
    CategoryFormComponent,
    BillListComponent,
    CreateBillComponent,
    HomeComponent,
  OrderComponent,
    CreateBankAccountComponent,
    ChefOrdersComponent,
    AboutPageComponent,

  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatFormFieldModule,
    NgModule,
    BrowserModule,
    HttpClientModule,
    FormsModule,
     NgChartsModule,

  ],
  exports: [DashboardComponent]
})
export class FeaturesModule { }
