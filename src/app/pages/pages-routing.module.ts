import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from '../layout/main-layout/main-layout.component';
import { ProfileComponent } from './profile/profile.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { CampaignDetailsComponent } from './campaign-details/campaign-details.component';
import { VerifyCodeComponent } from './verify-code/verify-code.component';
import { ConnectMailComponent } from './connect-mail/connect-mail.component';



const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '#/:source',
        component:DashboardComponent
      },
     
      {
        path:'userProfile',
        component: ProfileComponent
      },
     
      {
        path: ':source/campaign-details/:campaignid',
        component:CampaignDetailsComponent
      },
      // {
      //   path: 'campaign-detail/:campaignid',
      //   component:CampaignDetailsComponent
      // },
     
      // {
      //   path:'**',
      //   component: NotFoundComponent
      // }
     
    ],
  },{
    path: 'verify-code',
    component: VerifyCodeComponent,
  },
  {
    path:'connect-email',
    component: ConnectMailComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
