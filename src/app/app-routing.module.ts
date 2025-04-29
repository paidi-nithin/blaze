import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CheckLoginComponent } from './auth/check-login/check-login.component';
import { LoginPageComponent } from './auth/login-page/login-page.component';
import { AuthGuard } from './guards/auth.guard';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { InternalServerErrorComponent } from './internal-server-error/internal-server-error.component';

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
  {
    path:'404',
    component: NotFoundComponent
  },
  {
    path:'500',
    component:InternalServerErrorComponent
  },
  // {
  //   path: '**',
  //   redirectTo: '/404'
  // }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
