import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CheckLoginComponent } from './auth/check-login/check-login.component';
import { CookiesComponent } from './auth/cookies/cookies.component';
import { LoginPageComponent } from './auth/login-page/login-page.component';
import { PolicyComponent } from './auth/policy/policy.component';
import { TermsOfServiceComponent } from './auth/terms-of-service/terms-of-service.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { NotificationsComponent } from './layout/notifications/notifications.component';
import { SidemenuComponent } from './layout/sidemenu/sidemenu.component';
import { SideBarComponent } from './layout/side-bar/side-bar.component';
import { ToastNotificationComponent } from './shared/toast-notification/toast-notification.component';
import { ToastNotificationItemComponent } from './shared/toast-notification/toast-notification-item/toast-notification-item.component';
import { MatIconModule } from '@angular/material/icon';
import { AlertComponent } from './alert/alert.component';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialogModule } from '@angular/material/dialog';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { DetailsProgressBarComponent } from './layout/details-progress-bar/details-progress-bar.component';
import { HttpConfigInterceptor } from './service/interceptor/http-interceptor';
import { PickerModule } from '@ctrl/ngx-emoji-mart';
import { EmojiModule } from '@ctrl/ngx-emoji-mart/ngx-emoji';
import { CategorySidebarComponent } from './layout/category-sidebar/category-sidebar.component';


let materialModule = [
  MatIconModule,
  MatTooltipModule,
  MatDialogModule,
  FormsModule,
  ReactiveFormsModule,
  MatFormFieldModule,
  MatInputModule,

  
]


@NgModule({
  declarations: [
    AppComponent,
    CheckLoginComponent,
    CookiesComponent,
    LoginPageComponent,
    PolicyComponent,
    TermsOfServiceComponent,
    MainLayoutComponent,
    NotificationsComponent,
    SidemenuComponent,
    SideBarComponent,
    ToastNotificationComponent,
    ToastNotificationItemComponent,
    AlertComponent,
    DetailsProgressBarComponent,
    CategorySidebarComponent
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    PickerModule,
    EmojiModule,
    ...materialModule
    
  
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpConfigInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
