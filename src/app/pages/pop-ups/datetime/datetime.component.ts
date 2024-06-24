import { DatePipe } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DateTimePickerComponent } from 'src/app/shared/date-time-picker/date-time-picker.component';

@Component({
  selector: 'app-datetime',
  templateUrl: './datetime.component.html',
  styleUrls: ['./datetime.component.scss'],
  providers: [DatePipe] 
})
export class DatetimeComponent implements OnInit {
  selectedDate:any = ''
  activetime:any;
  datetimeResult:any;
  customHeader:any; 
  times: any[] = [
    "12:00 AM", "12:10 AM", "12:20 AM", "12:30 AM", "12:40 AM", "12:50 AM",
    "1:00 AM", "1:10 AM", "1:20 AM", "1:30 AM", "1:40 AM", "1:50 AM",
    "2:00 AM", "2:10 AM", "2:20 AM", "2:30 AM", "2:40 AM", "2:50 AM",
    "3:00 AM", "3:10 AM", "3:20 AM", "3:30 AM", "3:40 AM", "3:50 AM",
    "4:00 AM", "4:10 AM", "4:20 AM", "4:30 AM", "4:40 AM", "4:50 AM",
    "5:00 AM", "5:10 AM", "5:20 AM", "5:30 AM", "5:40 AM", "5:50 AM",
    "6:00 AM", "6:10 AM", "6:20 AM", "6:30 AM", "6:40 AM", "6:50 AM",
    "7:00 AM", "7:10 AM", "7:20 AM", "7:30 AM", "7:40 AM", "7:50 AM",
    "8:00 AM", "8:10 AM", "8:20 AM", "8:30 AM", "8:40 AM", "8:50 AM",
    "9:00 AM", "9:10 AM", "9:20 AM", "9:30 AM", "9:40 AM", "9:50 AM",
    "10:00 AM", "10:10 AM", "10:20 AM", "10:30 AM", "10:40 AM", "10:50 AM",
    "11:00 AM", "11:10 AM", "11:20 AM", "11:30 AM", "11:40 AM", "11:50 AM",
    "12:00 PM", "12:10 PM", "12:20 PM", "12:30 PM", "12:40 PM", "12:50 PM",
    "1:00 PM", "1:10 PM", "1:20 PM", "1:30 PM", "1:40 PM", "1:50 PM",
    "2:00 PM", "2:10 PM", "2:20 PM", "2:30 PM", "2:40 PM", "2:50 PM",
    "3:00 PM", "3:10 PM", "3:20 PM", "3:30 PM", "3:40 PM", "3:50 PM",
    "4:00 PM", "4:10 PM", "4:20 PM", "4:30 PM", "4:40 PM", "4:50 PM",
    "5:00 PM", "5:10 PM", "5:20 PM", "5:30 PM", "5:40 PM", "5:50 PM",
    "6:00 PM", "6:10 PM", "6:20 PM", "6:30 PM", "6:40 PM", "6:50 PM",
    "7:00 PM", "7:10 PM", "7:20 PM", "7:30 PM", "7:40 PM", "7:50 PM",
    "8:00 PM", "8:10 PM", "8:20 PM", "8:30 PM", "8:40 PM", "8:50 PM",
    "9:00 PM", "9:10 PM", "9:20 PM", "9:30 PM", "9:40 PM", "9:50 PM",
    "10:00 PM", "10:10 PM", "10:20 PM", "10:30 PM", "10:40 PM", "10:50 PM",
    "11:00 PM", "11:10 PM", "11:20 PM", "11:30 PM", "11:40 PM", "11:50 PM"
  ];


  constructor(
    public dialogRef: MatDialogRef<DatetimeComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private datePipe: DatePipe
    
  ){
    
  }



  ngOnInit(): void {
    console.log(this.data.selectedDateTime)
    this.selectedDate = this.convertStringToDate(this.data?.selectedDateTime?.date);
    this.customHeader = DateTimePickerComponent
   
    this.setActiveProperty()
    if(this.data.selectedDateTime.time){
      this.selectTime({
        time:this.data.selectedDateTime.time,
        active:false
      
  
      })

    }
    
    
    
  }

  convertStringToDate(dateStr: string): Date {
    // Parse the date string and return a Date object
    return new Date(dateStr);
  }

  setActiveProperty(){
    this.times = this.times.map(time => {
      return { time: time, active: false };
  });
  }
  
  
  selectTime(time:any){
    this.activetime = time.time;
    for (let eachTime of this.times){
      if(eachTime.time == this.activetime){
        eachTime.active = true
      } else{
        eachTime.active = false
      }
      
    }
   
    
  }
  _onSelectedChange(date: Date): void {
    console.log('Selected date:', date);
    this.selectedDate = date;
    console.log(date)
  }
  applyDateTime(){
    const formattedDate = this.selectedDate.toLocaleDateString('en-US', {
      month: 'short', // Abbreviated month name (e.g., Jan, Feb, etc.)
      day: 'numeric', // Numeric day of the month
      year: 'numeric' // Full year
    });
    this.datetimeResult = formattedDate + '  '+this.activetime
    this.dialogRef.close({timetoShow:this.datetimeResult,timeinPayload:this.selectedDate})

  }
  getTimestamp(dateString: string): number {
    const date = new Date(dateString);
    return date.getTime();
  }

  getDayOfWeekNames():any {
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  }

}
