import { ActivatedRoute } from '@angular/router';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {
  DateRange,
  DefaultMatCalendarRangeStrategy,
  MAT_DATE_RANGE_SELECTION_STRATEGY,
  MatCalendar,
} from '@angular/material/datepicker';

@Component({
  selector: 'app-date-range-picker',
  templateUrl: './date-time-picker.component.html',
  styleUrls: ['./date-time-picker.component.scss'],
  providers: [
    {
      provide: MAT_DATE_RANGE_SELECTION_STRATEGY,
      useClass: DefaultMatCalendarRangeStrategy,
    },
  ],
})
export class DateTimePickerComponent implements OnInit {
  
   
  
  @Output() selectedRangeValueChange = new EventEmitter<DateRange<Date>>();
  @Input() selectedDateRange: DateRange<Date>| any;

  
  preDefinedDateIndex: number = 0;
  minDate:Date = new Date();
  maxDate:Date = new Date();
  campaignId: string = ''
  dateRangeOptions:any = [
    { label: 'Last 7 days', value: 0 },
    { label: 'Last 30 Days', value: 1 },
    { label: 'Last 3 months', value: 2 },
    { label: 'Month to date', value: 3 },
    { label: 'Quarter to date', value: 4 }
  ];

  constructor(
    private activatedRoute : ActivatedRoute
  ) { }

  ngOnInit(): void {

    this.campaignId =  this.activatedRoute.snapshot.params['campaignid'];
    // this.getDefaultDateRange();
      this.maxDate = new  Date(
        this.minDate.getFullYear() + 1,
        this.minDate.getMonth(),
        this.minDate.getDate(),
      )
      this.minDate = new  Date(
        this.minDate.getFullYear() - 1,
        this.minDate.getMonth(),
        this.minDate.getDate(),
      )

      console.log("this.selectedDateRange",this.selectedDateRange)

      
  }




  _onSelectedChange(date: Date): void {
    if (
      this.selectedDateRange &&
      this.selectedDateRange.start &&
      date > this.selectedDateRange.start &&
      !this.selectedDateRange.end
    ) {
      this.selectedDateRange = new DateRange(
        this.selectedDateRange.start,
        date
      );
    } else {
      this.selectedDateRange = new DateRange(date, null);
    }

    console.log("this.selectedDateRange",this.selectedDateRange)
  }

  applyFilter(){
   console.log( this.getMatchingDateRangeOption())
    this.selectedRangeValueChange.emit(
      this.selectedDateRange
    )
  }
  getMatchingDateRangeOption() {
    if (!this.selectedDateRange?.start || !this.selectedDateRange?.end) {
      this.preDefinedDateIndex = -1;
      return null;
    }

    const startDate = new Date(this.selectedDateRange.start);
    const endDate = new Date(this.selectedDateRange.end);
    const today = new Date();
  
    const msInDay = 1000 * 60 * 60 * 24;
    const diffDays = Math.round((endDate.getTime() - startDate.getTime()) / msInDay);
  
    const sameMonth = startDate.getMonth() === endDate.getMonth();
    const sameQuarter =
      Math.floor(startDate.getMonth() / 3) === Math.floor(endDate.getMonth() / 3) &&
      startDate.getFullYear() === endDate.getFullYear();
    console.log('diffDays', diffDays);
    console.log("sameMonth",sameMonth)
    console.log("sameQuarter",sameQuarter)

    // Match logic
    if (diffDays === 7) { 
      this.preDefinedDateIndex=0
      return this.dateRangeOptions[0]
    
    }; // "Last 7 days" = 6 full days difference
    if (diffDays === 30) {
      this.preDefinedDateIndex=1
      return this.dateRangeOptions[1]}; // "Last 30 Days" = 29 full days
    if (diffDays >= 90 && diffDays <= 93) {
      this.preDefinedDateIndex=2
      return this.dateRangeOptions[2];} // Rough match for 3 months
  
    // Check "Month to date"
    if (
      startDate.getDate() === 1 &&
      endDate.getFullYear() === today.getFullYear() &&
      endDate.getMonth() === today.getMonth() &&
      endDate.getDate() === today.getDate()
    ) {
      this.preDefinedDateIndex=3
      return this.dateRangeOptions[3];
    }
  
    // Check "Quarter to date"
    const quarterStartMonth = Math.floor(today.getMonth() / 3) * 3;
    const quarterStart = new Date(today.getFullYear(), quarterStartMonth, 1);
  
    if (
      startDate.getTime() === quarterStart.getTime() &&
      endDate.toDateString() === today.toDateString()
    ) {
      this.preDefinedDateIndex=4
      return this.dateRangeOptions[4];
    }
    this.preDefinedDateIndex = -1;
    return null; // No match
  }


  getDefaultDateRange(){
    let campAnalytics = JSON.parse(localStorage.getItem('campAnalytics') || '');
    let isCampaignPresent = false;

    campAnalytics.map((obj: any) => {
      if(obj.campaignId == this.campaignId){
        this.preDefinedDateIndex = obj.index;
        isCampaignPresent = true;
        return;
      }
    })

    if(!isCampaignPresent){
      this.preDefinedDateIndex = 0;
    }

  }



  getPredifinedDateRageIndex(index: number) {

    let start !: Date;
    let end !: Date;
    let selectedDateRange!: DateRange<Date>
    this.preDefinedDateIndex = index;

    switch (index) {

      case 0: {
        let startDate = new Date();
        let endDate = new Date();
        endDate.setDate(startDate.getDate() - 7);
        start = startDate
        end = endDate
        break;
      }

      case 1: {
        let startDate = new Date();
        let endDate = new Date();
        endDate.setDate(startDate.getDate() - 30);
        start = startDate
        end = endDate
   
        break;
      }

      case 2: {
        let startDate = new Date();
        let endDate = new Date();
   
        endDate.setDate(startDate.getDate() - (30 * 3));
        start = startDate
        end = endDate
        break;
      }

      case 3: {
        let startDate = new Date();
        let endDate = new Date();
        endDate.setDate(1);
        start = startDate
        end = endDate
        break;
      }

      case 4:
        let startDate = new Date()
        
        let currentmonth = startDate.getMonth();

        let quarterMonth = 0;

        if (currentmonth < 3)
          quarterMonth = 0;

        if (currentmonth >= 3 && currentmonth < 6)
          quarterMonth = 3;

        if (currentmonth >= 6 && currentmonth < 9)
          quarterMonth = 6;

        if (currentmonth > 9)
          quarterMonth = 9;

        let endDate = new Date();
        endDate.setDate(1);
        endDate.setMonth(quarterMonth);

        start = startDate
        end = endDate

        break;
    }

    // let campAnalytics = JSON.parse(localStorage.getItem('campAnalytics') || '');
    // let isCampaignPresent = false;

    // campAnalytics.map((obj: any) => {
    //   if(obj.campaignId == this.campaignId){
    //     obj.startDate = end;
    //     obj.endDate = start;
    //     obj.index = index;
    //     isCampaignPresent = true;
    //     return;
    //   }
    // })

    // if(!isCampaignPresent){
    //   let obj = {
    //     campaignId : this.campaignId,
    //     startDate: end,
    //     endDate: start,
    //     index: index
    //   }
    //   campAnalytics.push(obj);
    // }

    // localStorage.setItem('campAnalytics', JSON.stringify(campAnalytics));
    selectedDateRange = new DateRange(end,start)
    this.selectedRangeValueChange.emit(selectedDateRange)
  }
}

