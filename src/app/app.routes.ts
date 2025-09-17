import { Routes } from '@angular/router';
import { AppLayoutComponent } from './app-layout/app-layout.component';
import { ProductGridComponent } from './product-grid/product-grid.component';
import { AdminLayoutComponent } from './admin/admin-layout/admin-layout.component';
import { OrdersComponent } from './admin/orders/orders.component';
import { InventoryComponent } from './admin/inventory/inventory.component';
import { AnalyticsComponent } from './admin/analytics/analytics.component';
import { LoginComponent } from './login/login.component';
import {AdminGuard} from './admin.guard';
import {ProfileCardComponent} from './profile-card/profile-card.component';
import {MinimalLayoutComponent} from './minimal-layout/minimal-layout.component';
import {AuthGuard} from './auth.guard';
import { RegisterComponent } from './auth/register/register.component';


export const routes: Routes = [
  {
    path: '',
    component: AppLayoutComponent,
    children: [
      { path: '', component: ProductGridComponent },
      { path: 'products', component: ProductGridComponent },
    ]
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'orders', component: OrdersComponent },
      { path: 'inventory', component: InventoryComponent },
      { path: 'analytics', component: AnalyticsComponent },
      { path: '', redirectTo: 'inventory', pathMatch: 'full' },
    ]
  },
  {
    path: '',
    component: MinimalLayoutComponent,
    children: [
      { path: 'profile', component: ProfileCardComponent,  },
      { path: 'login', component: LoginComponent, data:{ layout: 'none' } },
      { path: 'register', component: RegisterComponent },
    ]
  }
];
