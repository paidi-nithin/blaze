import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PagesRoutingModule } from './pages-routing.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { HttpConfigInterceptor } from '../service/interceptor/http-interceptor';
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
import { HeaderComponent } from './header/header.component';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatRadioModule} from '@angular/material/radio';
import { NgxMatDatetimePickerModule, NgxMatNativeDateModule, NgxMatTimepickerModule } from '@angular-material-components/datetime-picker';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatMenuModule} from '@angular/material/menu';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { AgGridAngular, AgGridModule } from 'ag-grid-angular';
import { DashboardComponent } from './dashboard/dashboard.component';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { DeleteAlertComponent } from './pop-ups/delete-alert/delete-alert.component';
import { PickerModule } from '@ctrl/ngx-emoji-mart';
import { EmojiModule } from '@ctrl/ngx-emoji-mart/ngx-emoji';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { NotFoundComponent } from './not-found/not-found.component';
import { MatIconModule } from '@angular/material/icon';
import { DeleteAccountdialogComponent } from './pop-ups/delete-accountdialog/delete-accountdialog.component';
import { CampaignDetailsComponent } from './campaign-details/campaign-details.component';
import { CreateCampaignComponent } from './pop-ups/create-campaign/create-campaign.component';
import { NgChartsModule } from 'ng2-charts';
import { WarmupHealthCheckComponent } from './campaign-details/warmup-health-check/warmup-health-check.component';
import { ProviderGraphComponent } from './campaign-details/warmup-health-check/provider-graph/provider-graph.component';
import { GraphLoaderComponent } from './graph-loader/graph-loader.component';
import { NgApexchartsModule } from 'ng-apexcharts';
import { AnalyticsTableComponent } from './analytics-table/analytics-table.component';
import { MatTableModule } from '@angular/material/table';
import { DomainHealthCheckComponent } from './campaign-details/domain-health-check/domain-health-check.component';
import { CampaignActivityComponent } from './campaign-details/campaign-activity/campaign-activity.component';
import { CampaignSettingsComponent } from './campaign-details/campaign-settings/campaign-settings.component';
import { ConnectMailComponent } from './connect-mail/connect-mail.component';
import { VerifyCodeComponent } from './verify-code/verify-code.component';
import { MatSliderModule } from '@angular/material/slider';
import { Ng5SliderModule } from 'ng5-slider';
import { FroalaEditorModule, FroalaViewModule } from 'angular-froala-wysiwyg';
import { DailyReportsComponent } from './campaign-details/campaign-settings/daily-reports/daily-reports.component';
import { WeeklyReportsComponent } from './campaign-details/campaign-settings/weekly-reports/weekly-reports.component';
import { NgxSliderModule } from '@angular-slider/ngx-slider';
import { ShareCampaignModalComponent } from './pop-ups/share-campaign-modal/share-campaign-modal.component';
import { ResetModalComponent } from './pop-ups/reset-modal/reset-modal.component';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { CampaignIntegrationSetUpComponent } from './pop-ups/campaign-integration-set-up/campaign-integration-set-up.component';
import { LimitExcededComponent } from './pop-ups/limit-exceded/limit-exceded.component';
import { WelcomeDialogComponent } from './pop-ups/welcome-dialog/welcome-dialog.component';
import { SearchCampaignDailogComponent } from './pop-ups/search-campaign-dailog/search-campaign-dailog.component';
import { DateTimePickerComponent } from '../shared/date-time-picker/date-time-picker.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CollectDetailsComponent } from './pop-ups/collect-details/collect-details.component';
import { SelectConnectOptionComponent } from './pop-ups/select-connect-option/select-connect-option.component';
import { OauthComponent } from './pop-ups/select-connect-option/oauth/oauth.component';
import { AppPasswordsComponent } from './pop-ups/select-connect-option/app-passwords/app-passwords.component';
import { UpdateCampaignComponent } from './pop-ups/update-campaign/update-campaign.component';
import { TabelLoaderComponent } from './tabel-loader/tabel-loader.component';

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
  MatSlideToggleModule,
  MatIconModule,
  MatTableModule,
  MatSliderModule,
  MatAutocompleteModule,
  MatTooltipModule,

  
]

@NgModule({
  declarations: [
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
    HeaderComponent,
    DashboardComponent,
    DeleteAlertComponent,
    NotFoundComponent,
    DeleteAccountdialogComponent,
    CampaignDetailsComponent,
    CreateCampaignComponent,
    WarmupHealthCheckComponent,
    ProviderGraphComponent,
    GraphLoaderComponent,
    AnalyticsTableComponent,
    DomainHealthCheckComponent,
    CampaignActivityComponent,
    CampaignSettingsComponent,
    ConnectMailComponent,
    VerifyCodeComponent,
    DailyReportsComponent,
    WeeklyReportsComponent,
    ShareCampaignModalComponent,
    ResetModalComponent,
    CampaignIntegrationSetUpComponent,
    LimitExcededComponent,
    WelcomeDialogComponent,
    SearchCampaignDailogComponent,
    CollectDetailsComponent,
    SelectConnectOptionComponent,
    OauthComponent,
    AppPasswordsComponent,
    UpdateCampaignComponent,
    TabelLoaderComponent,
  ], 
   imports: [
    CommonModule,
    NgChartsModule,
    NgApexchartsModule,
    PagesRoutingModule,
    SharedModule,
    PickerModule,
    EmojiModule,
    InfiniteScrollModule,
    FroalaEditorModule.forRoot(),
    FroalaViewModule.forRoot(),
    NgxSliderModule,


    
    ...materialModule,
  ],
  providers: [
    
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpConfigInterceptor,
      multi: true
    }
  ]
})export class PagesModule { }
