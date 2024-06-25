import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { CommunicationService } from 'src/app/service/communication.service';
import { DatetimeComponent } from '../pop-ups/datetime/datetime.component';
import { LaunchService } from 'src/app/service/launch.service';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { JobService } from 'src/app/service/job-service.service';
import { DeleteAlertComponent } from '../pop-ups/delete-alert/delete-alert.component';
import { LayoutService } from 'src/app/service/layout.service';
import { IncompleteDetailsComponent } from '../pop-ups/incomplete-details/incomplete-details.component';
import { SheetService } from 'src/app/service/sheet.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-launch-settings',
  templateUrl: './launch-settings.component.html',
  styleUrls: ['./launch-settings.component.scss'],
  providers: [DatePipe]
})
export class LaunchSettingsComponent implements OnInit {

  @Input() Jobdetailsobject: any;
  selectedDate: any = ''
  activetime: any;
  breadcrumbData: any
  jobId: any;
  selectedLauchoptions: any = 1;
  dateTimeToPayload: any;
  jobsettings: any;
  sheetUrl: any = false;
  datatosendIntoCalender:any;
  retriveloader:any = false;




  showDataTimePicker: any = false;
  buttonsList: any = []
  ActiveTab: any = 'Once';
  datetimeResult: any = ""
  options: any = [
    'Once every other day',
    'Once per day',
    'Twice per day',
    '3 times per day',
    '4 times per day',
    '6 times per day',
    '8 times per day'
  ]

  frequencyController = this.fb.group({
    selectedFrequency: [null]
  });

  launchtypeController = this.fb.group({
    selectlaunchtype:[null]
  })


  constructor(
    private fb: FormBuilder,
    private router: Router,
    private CommunicationService: CommunicationService,
    private dialog: MatDialog,
    private activateRoute: ActivatedRoute,
    private launchService: LaunchService,
    private jobservice: JobService,
    private toastNotification: ToastNotificationService,
    private sheetService: SheetService,
    private layoutService: LayoutService,
    private datePipe: DatePipe
  ) {

  }

  ngOnInit(): void {
    console.log(this.Jobdetailsobject)
    this.jobId = this.activateRoute.snapshot.params['id']
    this.CommunicationService.triggerButtonClick(true);
    this.breadcrumbData = [
      {
        name: 'Home',
        link: '/',
      },
      {
        name: 'dashboard',
        link: '/'
      },
      {
        name: '',
        link: ``
      }
    ];



    this.buttonsList = [
      {
        name: 'Repeatedly',
        active: false
      },
      {
        name: 'Once',
        active: false
      }
    ]
    
    this.launchtypeController.get('selectlaunchtype')?.setValue(this.ActiveTab)
    this.SelectSection({ name: this.ActiveTab })
    this.retriveSettings()
    this.retrivesheetUrl()

  }

  handleJobDetails(jobDetails: any) {
    // This method will be called when HeaderComponent emits Jobdetailsobject event
    console.log(jobDetails)
    const scraperTarget = jobDetails?.jobs?.jobType;
    let scraperBreadCrumbDetails = {
      scraperDomain:'',
      path:''

    }
    

    switch (scraperTarget) {
        case 1:
          scraperBreadCrumbDetails.scraperDomain = 'LinkedIn Profile Scraper'
          scraperBreadCrumbDetails.path = '/'
           
            break;
        case 2:
          scraperBreadCrumbDetails.scraperDomain = 'LinkedIn Company Scraper'
          scraperBreadCrumbDetails.path = '/linkedin-company-scraper'
           
            break;
        default:
          scraperBreadCrumbDetails.scraperDomain = 'Unknown Scraper'
          scraperBreadCrumbDetails.path = '/'

            
            break;
    }

    this.breadcrumbData = [
      {
        name: 'Home',
        link: '/',
      },
      {
        name: scraperBreadCrumbDetails.scraperDomain,
        link: scraperBreadCrumbDetails.path
      },
      {
        name: jobDetails.jobs.jobTitle,
        link: `scrapper-setup/profilestoscrape/${this.jobId}`
      }
    ];
    
    
    

    
  }

  SelectSection(tab: any) {
    this.ActiveTab = tab.name
    for (let button of this.buttonsList) {
      button.active = (button.name === tab.name);
    }
    if (tab.name == 'Repeatedly') {
      this.showDataTimePicker = false
    } else if (tab.name == 'Once' && this.selectedLauchoptions == 2){
      this.showDataTimePicker = true
    }



  }


  GotoLaunchPage() {
    this.jobservice.storeStep(this.jobId, 2).subscribe()
    this.router.navigateByUrl(`/launching-section/${this.jobId}`)
  }


  SelectingLaunchScheduling(type: any) {
    if (type == 'Launch-at-specific-time') {

      this.selectedLauchoptions = 2
      this.showDataTimePicker = true
    } else {
      this.selectedLauchoptions = 1
      this.showDataTimePicker = false
    }

  }

  SaveOnceActions(decidingType: any) {
    let payload = {}

    switch (decidingType) {

      case 'date-time':
        payload = {
          jobId: this.jobId,
          launchType: 1,
          launchOption: this.selectedLauchoptions,
          launchTime: this.dateTimeToPayload,
          frequency: ""
        }
        break
      case 'manually':
        payload = {
          jobId: this.jobId,
          launchType: 1,
          launchOption: this.selectedLauchoptions,
          launchTime: '',
          frequency: ""
        }
        break
      default:
        break


    }
    console.log(payload)
    this.saveSettings(payload)
  }

  saveRepeatedlyActions() {
    const payload = {
      jobId: this.jobId,
      launchType: 2,
      launchOption: this.selectedLauchoptions || '',
      launchTime: this.dateTimeToPayload || '',
      frequency: this.frequencyController.get('selectedFrequency')?.value || ''

    }
    this.saveSettings(payload)

  }

  selectFrequency() {
    const selectedFrequency = this.frequencyController.get('selectedFrequency')?.value;
    console.log(selectedFrequency);

  }

  SelectLaunchType(){
    const launchtype = this.launchtypeController.get('selectlaunchtype')?.value;
    console.log(launchtype)
    this.ActiveTab = launchtype


  }

  saveSettings(payload: any) {
    this.launchService.saveSettings(payload).subscribe((res: any) => {
      if (res.code == 200) {
        this.GotoLaunchPage()
        this.toastNotification.addNotification(
          "Saved successfully",
          "",
          NotificationEnum.SUCCESS
        )

      }


    })

  }


  retriveSettings() {
    this.retriveloader = true
    this.launchService.retriveSettings(this.jobId).subscribe((res: any) => {
      this.retriveloader = false
      if (res.responseCodeJson.code == 200) {
        this.jobsettings = res.object
        this.selectedLauchoptions = this.jobsettings.launchOption
        if (this.selectedLauchoptions == 2) {
          this.SelectingLaunchScheduling('Launch-at-specific-time')
          
        } else if(this.selectedLauchoptions ==1){
          this.SelectingLaunchScheduling('Launch-Manually')
          

        }
        this.frequencyController.get('selectedFrequency')?.setValue(this.jobsettings.frequency);
        if (this.jobsettings.launchType && this.jobsettings.launchType == 1) {
          this.ActiveTab = 'Once'
          this.launchtypeController.get('selectlaunchtype')?.setValue(this.ActiveTab)
          console.log(this.launchtypeController.get('selectlaunchtype'))
        }
        else if (this.jobsettings.launchType && this.jobsettings.launchType == 2) {
          this.ActiveTab = 'Repeatedly'
          this.launchtypeController.get('selectlaunchtype')?.setValue(this.ActiveTab)
        }
        this.SelectSection({ name: this.ActiveTab })
        if(this.jobsettings.launchTime){
          this.convertTimeAndSet()

        }
        

       


      }
    })
  }

  convertTimeAndSet() {
    console.log(this.jobsettings.launchTime);
    const date = new Date(this.jobsettings.launchTime);
  
    // Format the entire date object
    this.datetimeResult = this.datePipe.transform(date, 'MMM d, y  hh:mm a');
  
    // Format the date and time separately but using the same date object
    this.datatosendIntoCalender = {
      date: this.datePipe.transform(date, 'MMM d, y'),
      time: this.datePipe.transform(date, 'hh:mm a')
    };
  }
  

  

  retrivesheetUrl() {
    this.sheetService.retriveUrl(this.jobId).subscribe((res: any) => {
      if (res.responseCodeJson.code == 200) {
        this.sheetUrl = true
      } else {
        this.sheetUrl = false
      }
    })
  }





  openDatetimecalender() {
    const dialog = this.dialog.open(DatetimeComponent, {
      data: {
        selectedDateTime:this.datatosendIntoCalender
      },
      backdropClass: 'backdrop-background',
    });

    dialog.afterClosed().subscribe((result: any) => {
      if (result) {
        this.datetimeResult = result.timetoShow
        this.dateTimeToPayload = this.convertToISO8601(this.datetimeResult)

      }
    })

  }

convertToISO8601(dateString: string): string {
  // Parse the input date string
  const date = new Date(dateString);

  // Define the offset in minutes (+5:30)
  const offsetMinutes = 5 * 60 + 30;

  // Adjust the date object by adding the offset
  date.setMinutes(date.getMinutes() + offsetMinutes);

  // Convert the adjusted date to an ISO 8601 string
  return date.toISOString();
}



  DiscardScrapper() {
    const dialogRef = this.dialog.open(DeleteAlertComponent, {
      data: {
        id: this.jobId
      },
      backdropClass: 'backdrop-background',
    });
    dialogRef.afterClosed().subscribe((res: any) => {
      if (res) {
        this.router.navigateByUrl('')
      }
    })

  }

  savescrapper() {

    const launchType = this.jobsettings?.lauchType || 1
    const launchOption = this.selectedLauchoptions

    if ((this.selectedLauchoptions == 2 && !this.dateTimeToPayload) || !this.sheetUrl) {
      const dialogRef = this.dialog.open(IncompleteDetailsComponent, {
        data: {
          id: this.jobId

        },
        backdropClass: 'backdrop-background',
      });
      dialogRef.afterClosed().subscribe((res: any) => {
        if (res) {
          const payload = {
            jobId: this.jobId,
            launchType: launchType,
            launchOption: launchOption,
            launchTime: this.dateTimeToPayload || '',
            frequency: this.frequencyController.get('selectedFrequency')?.value || ''
          }
          this.launchService.saveSettings(payload).subscribe((res: any) => {
            if (res.code == 200) {
              
              this.toastNotification.addNotification(
                "Saved With Incomplete Details",
                "",
                NotificationEnum.WARNING
              )
              this.router.navigateByUrl('')

            }


          })


        }
      })

    } else {
      const payload = {
        jobId: this.jobId,
        launchType: launchType,
        launchOption: launchOption,
        launchTime: this.dateTimeToPayload || '',
        frequency: this.frequencyController.get('selectedFrequency')?.value || ''

      }
      this.saveSettings(payload)
    }
  }
}
