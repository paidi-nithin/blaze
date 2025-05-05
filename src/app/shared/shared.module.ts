import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { DateTimePickerComponent } from './date-time-picker/date-time-picker.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCalendar, MatDatepickerModule } from '@angular/material/datepicker';
import { LogoutAddNewProfileComponent } from './logout-add-new-profile/logout-add-new-profile.component';

let components = [
  BreadcrumbComponent,
  DateTimePickerComponent,

]

@NgModule({
  declarations: [
    BreadcrumbComponent,
    DateTimePickerComponent,
    LogoutAddNewProfileComponent,

  ],

  
  imports: [
    CommonModule,
    MatIconModule,
    MatFormFieldModule,
    FormsModule,
    MatDatepickerModule,
    
  ],
  exports :[...components]
})
export class SharedModule { }
