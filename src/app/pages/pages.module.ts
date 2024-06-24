import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PagesRoutingModule } from './pages-routing.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { HttpConfigInterceptor } from '../service/interceptor/http-interceptor';
import { ScrapperBaseComponent } from './scrapper-base/scrapper-base.component';
import { ProfileComponent } from './profile/profile.component';
import { MatDialogModule } from '@angular/material/dialog';
import { UserSecurityComponent } from './profile/user-security/user-security.component';
import { UserInfoComponent } from './profile/user-info/user-info.component';
import { UserActivityComponent } from './profile/user-activity/user-activity.component';
import { AddProfileImageDialogComponent } from './profile/user-info/add-profile-image-dialog/add-profile-image-dialog.component';
import { ChangePasswordDialogComponent } from './profile/user-security/change-password-dialog/change-password-dialog.component';
import { MailSentConfirmationDialogComponent } from './profile/user-security/change-password-dialog/mail-sent-confirmation-dialog/mail-sent-confirmation-dialog.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { PersonalFieldComponent } from './profile/user-info/edit-personal-details-dialog/personal-field/personal-field.component';
import { EditPersonalDetailsDialogComponent } from './profile/user-info/edit-personal-details-dialog/edit-personal-details-dialog.component';
import { CompanyFieldComponent } from './profile/user-info/edit-personal-details-dialog/company-field/company-field.component';
import { SocialFieldComponent } from './profile/user-info/edit-personal-details-dialog/social-field/social-field.component';
import { TimezoneFieldComponent } from './profile/user-info/edit-personal-details-dialog/timezone-field/timezone-field.component';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { ContactFieldComponent } from './profile/user-info/edit-personal-details-dialog/contact-field/contact-field.component';
import { SharedModule } from '../shared/shared.module';
import { ScrapperDetailsComponent } from './scrapper-details/scrapper-details.component';
import { ScrapperTittleIntailiserComponent } from './pop-ups/scrapper-tittle-intailiser/scrapper-tittle-intailiser.component';
import { ProfileScrappingComponent } from './profile-scrapping/profile-scrapping.component';
import { LaunchSettingsComponent } from './launch-settings/launch-settings.component';
import { HeaderComponent } from './header/header.component';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatRadioModule} from '@angular/material/radio';
import { NgxMatDatetimePickerModule, NgxMatNativeDateModule, NgxMatTimepickerModule } from '@angular-material-components/datetime-picker';
import { LaunchingPageComponent } from './launching-page/launching-page.component';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatMenuModule} from '@angular/material/menu';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { ResultsComponent } from './launching-page/results/results.component';
import { AgGridAngular, AgGridModule } from 'ag-grid-angular';
import { DashboardComponent } from './dashboard/dashboard.component';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { DeleteAlertComponent } from './pop-ups/delete-alert/delete-alert.component';
import { DownloadDataComponent } from './pop-ups/download-data/download-data.component';
import { ConnectToLinkedInComponent } from './connect-to-linked-in/connect-to-linked-in.component';
import { ActivityComponent } from './launching-page/activity/activity.component';
import { DatetimeComponent } from './pop-ups/datetime/datetime.component';
import { CreateScraperIntialiserComponent } from './pop-ups/create-scraper-intialiser/create-scraper-intialiser.component';
import { PickerModule } from '@ctrl/ngx-emoji-mart';
import { EmojiModule } from '@ctrl/ngx-emoji-mart/ngx-emoji';
import { ScraperSetupLoaderComponent } from './scraper-setup-loader/scraper-setup-loader.component';
import { IncompleteDetailsComponent } from './pop-ups/incomplete-details/incomplete-details.component';
import { SearchScraperComponent } from './pop-ups/search-scraper/search-scraper.component';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { CompanyScraperComponent } from './company-scraper/company-scraper.component';

let materialModule = [
  MatDialogModule,
  MatFormFieldModule,
  FormsModule,
  ReactiveFormsModule,
  HttpClientModule,
  MatInputModule,
  MatSelectModule,
  MatOptionModule,
  MatCheckboxModule,
  MatRadioModule,
  MatNativeDateModule,
  NgxMatDatetimePickerModule,
  NgxMatNativeDateModule,
  NgxMatTimepickerModule,
  MatNativeDateModule,
  MatDatepickerModule,
  MatMenuModule,
  MatProgressBarModule,
  AgGridModule,
  MatSlideToggleModule

  
]

@NgModule({
  declarations: [
    ScrapperBaseComponent,
    ProfileComponent,
    UserSecurityComponent,
    UserInfoComponent,
    UserActivityComponent,
    AddProfileImageDialogComponent,
    ChangePasswordDialogComponent,
    MailSentConfirmationDialogComponent,
    PersonalFieldComponent,
    EditPersonalDetailsDialogComponent,
    CompanyFieldComponent,
    SocialFieldComponent,
    TimezoneFieldComponent,
    ContactFieldComponent,
    ScrapperDetailsComponent,
    ScrapperTittleIntailiserComponent,
    ProfileScrappingComponent,
    LaunchSettingsComponent,
    HeaderComponent,
    LaunchingPageComponent,
    ResultsComponent,
    DashboardComponent,
    DeleteAlertComponent,
    DownloadDataComponent,
    ConnectToLinkedInComponent,
    ActivityComponent,
    DatetimeComponent,
    CreateScraperIntialiserComponent,
    ScraperSetupLoaderComponent,
    IncompleteDetailsComponent,
    SearchScraperComponent,
    CompanyScraperComponent,
  ],
  imports: [
    CommonModule,
    PagesRoutingModule,
    SharedModule,
    PickerModule,
    EmojiModule,
    InfiniteScrollModule,
    ...materialModule,
  ],
  providers: [
    
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpConfigInterceptor,
      multi: true
    }
  ]
})
export class PagesModule { }
