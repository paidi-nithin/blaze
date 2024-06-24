import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { CommunicationService } from 'src/app/service/communication.service';
import { JobService } from 'src/app/service/job-service.service';
import { SheetService } from 'src/app/service/sheet.service';
import { StateService } from 'src/app/service/state.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { spreadsheetUrlValidator } from 'src/app/service/validator.service';
import { IncompleteDetailsComponent } from '../pop-ups/incomplete-details/incomplete-details.component';
import { DeleteAlertComponent } from '../pop-ups/delete-alert/delete-alert.component';
import { LaunchService } from 'src/app/service/launch.service';

@Component({
  selector: 'app-profile-scrapping',
  templateUrl: './profile-scrapping.component.html',
  styleUrls: ['./profile-scrapping.component.scss']
})
export class ProfileScrappingComponent implements OnInit {

  //  importing data from the headerComponent
  @Input() Jobdetails: any;
  opensettings: any = false
  options: any = []
  breadcrumbData: any;
  jobDetails:any;
  jobId: any = '';
  patternMistamtch: any = false;
  category: any;
  sheetId: any;
  sheetDetails:any;
  selectedIndex: any;
  savespinner = false;
  saveheaderSpinner:any = false
  sheetLoader:any = false;
  settingsObject:any = false
  columnselectControl = this.fb.group({
    selectedOption: [null, Validators.required]
  });
  columnsloader: any = false;

  formControl = this.fb.group({
    Url: [null, [Validators.required]],
    // selectedOption:[null]

  });
  defaultname: any = ""

  constructor(
    private fb: FormBuilder,
    private dialog: MatDialog,
    private communicationService: CommunicationService,
    private router: Router,
    private activateRoute: ActivatedRoute,
    private elementRef: ElementRef,
    private sheetService: SheetService,
    private stateService: StateService,
    private Jobservice:JobService,
    private toastNotification: ToastNotificationService,
    private launchService:LaunchService
  ) {

  }

  ngOnInit(): void {

    this.breadcrumbData = [
      {
        name: 'Home',
        link: '/',
      },
      {
        name: 'Dashboard',
        link: '/'
      },
      {
        name: 'Tittle',
        link: ``
      }
    ];
    this.communicationService.triggerButtonClick(true);
    this.jobId = this.activateRoute.snapshot.params['id']
    this.category = this.activateRoute.snapshot.queryParams['category']
    this.retrivesheetUrl();
    this.retrivesettings()


    this.formControl.get('Url')?.valueChanges.subscribe((value: any) => {
      const urlPattern = /^(https?:\/\/)?(www\.)?docs\.google\.com\/spreadsheets\/d\/[a-zA-Z0-9-_]+\/?.*$/;
      const validUrl = urlPattern.test(value);
      if (!validUrl) {
        this.formControl.get('Url')?.setErrors({
          invalid: true
        })
        this.patternMistamtch = true
      } else {
        this.patternMistamtch = false;
        this.stateService.setInputValue(value);
        const urlWithId: any = this.formControl.get('Url')?.value;
        const urlidParts = urlWithId.split('/')
        this.sheetId = (urlidParts[5])
        if (this.sheetId) {
          this.saveandopenSettings(this.sheetId)


        }

      }


    });

    


  }

  retrivesheetUrl() {
    this.sheetLoader = true;
    this.sheetService.retriveUrl(this.jobId).subscribe((res: any) => {
      this.sheetLoader = false;
      if (res.responseCodeJson.code == 200) {
        if (res.object) {
          this.sheetDetails = res.object
          this.formControl.controls['Url'].setValue(res.object.sheetUrl);
          this.selectedIndex = res.object.columnIndex
          console.log('this.selectedIndex',this.selectedIndex)
          // console.log(res.object.columnIndex)
          // this.formControl.controls['selectedOption'].setValue(res.object.columnName)
          // this.retriveColumns()
        }
      }
    })
  }

  retrivesettings(){
    this.launchService.retriveSettings(this.jobId).subscribe((resp =>{
      if (resp.responseCodeJson.code ==200){
        this.settingsObject = resp.object


      }
    }))
  }


  

  columnsSelectControl() {
    this.columnselectControl.get('selectedOption')!.valueChanges.subscribe((selectedValue) => {
      this.selectedIndex = this.options.findIndex((option: any) => option === selectedValue);
      console.log(this.options)
      console.log(this.selectedIndex)
      // this.stateService.setSelectedColumn(this.selectedIndex, this.options)
    });
  }

  // setDefaultColumn(savedColumn: string) {
  //   if (savedColumn && this.options.includes(savedColumn)) {
  //     this.columnselectControl.get('selectedOption')?.setValue(savedColumn);
  //   } else if (this.options.length > 0) {
  //     this.columnselectControl.get('selectedOption')?.setValue(this.options[0]);
  //   }
  // }


  saveandopenSettings(sheetId: any) {
    this.opensettings = true;
    this.columnsloader = true;
    this.sheetService.retriveColumns(sheetId).subscribe(
      (res: any) => {
        this.columnsloader = false;
        if (res.responseCodeJson.code == 200) {
          const list = res.list[0].split(', ');
          if(this.sheetDetails?.columnName){
          this.columnselectControl?.controls['selectedOption'].setValue(this.sheetDetails?.columnName)


          }
          this.options = list;
          this.columnsSelectControl()
        } else {
          console.error('Unexpected response code:', res.responseCodeJson.code);
        }
      },
      (error) => {
        this.columnsloader = false;
        this.toastNotification.addNotification(
          'Failed to retrieve columns',
          'Please ensure the sheet is publicly accessible and try again.',
          NotificationEnum.WARNING
        )
        console.error('Error retrieving columns:', error);
      }
    );


  }

  saveSheetUrl() {
    this.saveheaderSpinner = true;
    const sheetUrl = this.formControl.controls['Url']?.value ||'';
    const columnName = this.options[this.selectedIndex]

    const payload = {
      jobId: this.jobId,
      sheetUrl: sheetUrl,
      columnName: columnName,
      columnIndex: this.selectedIndex
    }
    this.sheetService.saveUrl(payload).subscribe((resp) => {
      this.saveheaderSpinner = false;
      console.log('url is saved')
    })
  }


  naviagetetoLaunchSettings() {
    this.saveSheetUrl()
    this.savespinner = true;

    console.log('this.selectedIndex',this.selectedIndex)
    this.sheetService.selectcolumns(this.selectedIndex, this.sheetId).subscribe((res: any) => {
      this.savespinner = false
      if (res.responseCodeJson.code == 200) {
        this.Jobservice.storeStep(this.jobId,1).subscribe()
        this.communicationService.CallingProgressbar({ name: 'Launch settings' })
        this.router.navigateByUrl(`scrapper-setup/launchsettings/${this.jobId}`)

      }
    })



  }
  handleData(event: any) {
    const scraperTarget = event?.jobs?.jobType;
    this.jobDetails = event?.jobs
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
        name: this.jobDetails.jobTitle,
        link: `scrapper-setup/profilestoscrape/${this.jobId}`
      }
    ];
  }

  savescrapper(){
    console.log(this.selectedIndex,this.formControl.get('Url')?.value)
    if(!this.formControl.get('Url')?.value || this.selectedIndex == undefined ){
      const dialogRef = this.dialog.open(IncompleteDetailsComponent, {
        data: {
          id:this.jobId
          
        },
        backdropClass: 'backdrop-background',
      });
      dialogRef.afterClosed().subscribe((res:any) =>{
        if(res){
          this.saveSheetUrl()
          this.router.navigateByUrl('')
        
        }
      })

    } else{
      this.saveSheetUrl()
      this.naviagetetoLaunchSettings()
      
    }
    

    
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



}
