import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CheckLoginComponent } from './auth/check-login/check-login.component';
import { LoginPageComponent } from './auth/login-page/login-page.component';
import { AuthGuard } from './guards/auth.guard';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { InternalServerErrorComponent } from './internal-server-error/internal-server-error.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermsSerivceComponent } from './terms-serivce/terms-serivce.component';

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
    path: 'privacy-Policy',
    component: PrivacyPolicyComponent,
  },
 
  {
    path: 'terms-of-service',
    component: TermsSerivceComponent,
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
