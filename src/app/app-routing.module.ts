import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CheckLoginComponent } from './auth/check-login/check-login.component';
import { LoginPageComponent } from './auth/login-page/login-page.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  
    {
      path: '',
      loadChildren: () =>
      import('./pages/pages.module').then((m) => m.PagesModule),
      canActivate: [AuthGuard],
    },

  
  {
    path :'login',
    component: LoginPageComponent
  },
  {
    path: 'chk-credentials/:userId/:companyId/:token',
    component: CheckLoginComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
