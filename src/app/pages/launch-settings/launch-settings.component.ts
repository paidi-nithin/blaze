import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { CommunicationService } from 'src/app/service/communication.service';

@Component({
  selector: 'app-launch-settings',
  templateUrl: './launch-settings.component.html',
  styleUrls: ['./launch-settings.component.scss']
})
export class LaunchSettingsComponent implements OnInit {


  // datetimecontrols
  selectedDate:any = ''
  activetime:any;
  breadcrumbData:any
  
  //  date time control end 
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

  
  showDataTimePicker:any = false;
  buttonsList:any = []
  ActiveTab:any = 'Once';
  datetimeResult:any = ""
  options:any=[ 

  'Once every other day',
  'Once per day',
  'Twice per day',
  '3 times per day',
  '4 times per day',
  '6 times per day',
  '8 times per day'  
]

  frequencyController = this.fb.group({})


  constructor(
    private fb:FormBuilder,
    private router :Router,
    private CommunicationService:CommunicationService
  ){

  }

  ngOnInit(): void {
    this.CommunicationService.triggerButtonClick(true);
    this.breadcrumbData = [
      {
        name: 'Home',
        link: '/',
      },
      {
        name: 'Scrap Base',
        link: '/'
      },
      {
        name:'Tittle',
        link:``
      }
    ];

    this.setActiveProperty()
    
    this.buttonsList = [
      {
        name: 'Repeatedly',
        active:false
      },
      {
        name: 'Once',
        active: false
      }
    ]
    this.SelectSection({name:this.ActiveTab})
   
  }

  SelectSection(tab:any){
    this.ActiveTab = tab.name
    for (let button of this.buttonsList) {
      button.active = (button.name === tab.name);
    }
    
    this.showDataTimePicker = false

  

  }


  GotoLaunchPage(){
    this.router.navigateByUrl('/launchingSection')
  }


  SelectingLaunchScheduling(type:any){
    if(type == 'Launch-at-specific-time'){
      this.showDataTimePicker = true
    } else{
      this.showDataTimePicker = false
    }
    
  }
  setActiveProperty(){
    
    this.times = this.times.map(time => {
      return { time: time, active: false };
  });
  }
  
  selectTime(time:any){
    this.activetime = time.time;
    for (let eachTime of this.times){
      if(eachTime == time){
        eachTime.active = true
      } else{
        eachTime.active = false
      }
      
    }
   
    
  }
  _onSelectedChange(date: Date): void {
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
  }

}
