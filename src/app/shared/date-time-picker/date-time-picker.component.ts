import { Component } from '@angular/core';
import { MatCalendarHeader } from '@angular/material/datepicker';

@Component({
  selector: 'app-date-time-picker',
  templateUrl: './date-time-picker.component.html',
  styleUrls: ['./date-time-picker.component.scss']
})
export class DateTimePickerComponent  extends MatCalendarHeader<any> {
  getDayOfWeekNames(): any[] {
    return ['S', 'M', 'T', 'W', 'T', 'F', 'S']; // Single-letter day names
  }

}
