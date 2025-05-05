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
import { HttpConfigInterceptor } from './service/interceptor/http-interceptor';
import { PickerModule } from '@ctrl/ngx-emoji-mart';
import { EmojiModule } from '@ctrl/ngx-emoji-mart/ngx-emoji';
import { InternalServerErrorComponent } from './internal-server-error/internal-server-error.component';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { DataEffects } from './store/effects/data.effects';
import { dataReducer } from './store/reducers/data.reducer';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { MatSliderModule } from '@angular/material/slider';
import { Ng5SliderModule } from 'ng5-slider';
import { FroalaEditorModule, FroalaViewModule } from 'angular-froala-wysiwyg';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermsSerivceComponent } from './terms-serivce/terms-serivce.component';


let materialModule = [
  MatIconModule,
  MatTooltipModule,
  MatDialogModule,
  FormsModule,
  ReactiveFormsModule,
  MatFormFieldModule,
  MatInputModule,
  MatMenuModule,
  MatTableModule,
  


  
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
    InternalServerErrorComponent,
    PrivacyPolicyComponent,
    TermsSerivceComponent
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    HttpClientModule,
    PickerModule,
    EmojiModule,
    FroalaEditorModule,
    FroalaViewModule,
    
    StoreModule.forRoot({ data: dataReducer }),    //{ data: dataReducer }
    EffectsModule.forRoot([DataEffects]),   //[DataEffects]
    StoreDevtoolsModule.instrument({
      maxAge: 25, // Retains last 25 states  
      }),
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
