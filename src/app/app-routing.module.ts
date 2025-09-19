import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminGuard } from './core/guards/admin.guard';
import { AuthGuard } from './core/guards/auth.guard';
import { AboutPageComponent } from './features/about-page/about-page.component';
import { AdminContactComponent } from './features/admin-contact/admin-contact.component';
import { UsersComponent } from './features/admin/users/users.component';
import { BillListComponent } from './features/bill-list/bill-list.component';
import { CreateBillComponent } from './features/bill-list/create-bill/create-bill.component';
import { CategoryFormComponent } from './features/category-list/category-form/category-form.component';
import { CategoryListComponent } from './features/category-list/category-list.component';
import { ChangePasswordComponent } from './features/change-password/change-password.component';
import { ChefOrdersComponent } from './features/chef-orders/chef-orders.component';
import { ContactComponent } from './features/contact/contact.component';
import { CreateBankAccountComponent } from './features/create-bank-account/create-bank-account.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ForgotPasswordComponent } from './features/forgot-password/forgot-password.component';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/login/login.component';
import { OrderComponent } from './features/order/order.component';
import { ProductFormComponent } from './features/product-list/product-form/product-form.component';
import { ProductListComponent } from './features/product-list/product-list.component';
import { SignupComponent } from './features/signup/signup.component';
const routes: Routes = [
  // { path: '', redirectTo: '/home', pathMatch: 'full' },
{ path: '', component: HomeComponent },

  // { path: '', component: DashboardComponent, canActivate: [AuthGuard] },
{ path: 'login', component: LoginComponent },
{ path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
{ path: 'signup', component: SignupComponent },
{ path: 'forgot-password', component: ForgotPasswordComponent },
{ path: 'change-password', component: ChangePasswordComponent, canActivate: [AuthGuard] },
{ path: 'admin/users', component: UsersComponent, canActivate: [AuthGuard, AdminGuard] },
{path:'admin', component:DashboardComponent, canActivate:[AuthGuard, AdminGuard]},
{path:'contact',component:ContactComponent,canActivate:[AuthGuard]},
{ path: 'admin/contact', component: AdminContactComponent, canActivate: [AdminGuard] }, // admin page
{path:'home',component:HomeComponent},
{ path: 'products', component: ProductListComponent, canActivate: [AuthGuard] },
{ path: 'products/add', component: ProductFormComponent, canActivate: [AuthGuard, AdminGuard] },
{ path: 'products/edit/:id', component: ProductFormComponent, canActivate: [AuthGuard, AdminGuard] },
{ path: 'categories', component: CategoryListComponent, canActivate: [AuthGuard] },
{ path: 'categories/add', component: CategoryFormComponent, canActivate: [AuthGuard, AdminGuard] },
{ path: 'categories/edit/:id', component: CategoryFormComponent, canActivate: [AuthGuard, AdminGuard] },
{ path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
{ path: 'bills', component: BillListComponent, canActivate: [AuthGuard] },
{ path: 'bills/create', component: CreateBillComponent, canActivate: [AuthGuard] },
{ path: 'order', component: OrderComponent,  },
{ path: 'createAccount', component: CreateBankAccountComponent,  },
{ path: 'chef-order', component: ChefOrdersComponent,  },
{ path: 'about-page', component: AboutPageComponent,  },

{ path: '', redirectTo: '/bills', pathMatch: 'full' },
{ path: '**', redirectTo: '' }, ];
 @NgModule(
  { imports: [RouterModule.forRoot(routes)],
     exports: [RouterModule] })
     export class AppRoutingModule { }
