import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainLayoutComponent } from '../layout/main-layout/main-layout.component';
import { ScrapperBaseComponent } from './scrapper-base/scrapper-base.component';
import { ProfileComponent } from './profile/profile.component';
import { ScrapperDetailsComponent } from './scrapper-details/scrapper-details.component';
import { ProfileScrappingComponent } from './profile-scrapping/profile-scrapping.component';
import { LaunchSettingsComponent } from './launch-settings/launch-settings.component';
import { LaunchingPageComponent } from './launching-page/launching-page.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ConnectToLinkedInComponent } from './connect-to-linked-in/connect-to-linked-in.component';



const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        component: ScrapperBaseComponent ,
      },
      {
        path:"scrapper-setup/:id",
        component:ScrapperDetailsComponent
      },
      {
        path:'scrapper-setup/profilestoscrape/:id',
        component: ProfileScrappingComponent
      },
      {
        path:'scrapper-setup/launchsettings/:id',
        component: LaunchSettingsComponent
      },
      {
        path:'scrapper-setup/connecttoLinkedIn/:id',
        component:ConnectToLinkedInComponent

      },
      {
        path:'userProfile',
        component: ProfileComponent
      },
      {
        path:'launchingSection',
        component: LaunchingPageComponent
      },
      {
        path:'dashboard',
        component: DashboardComponent
      },
      
      
      
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
