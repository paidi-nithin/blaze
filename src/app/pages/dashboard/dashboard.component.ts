import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeleteAlertComponent } from '../pop-ups/delete-alert/delete-alert.component';
import { ScrapperTittleIntailiserComponent } from '../pop-ups/scrapper-tittle-intailiser/scrapper-tittle-intailiser.component';
import { JobService } from 'src/app/service/job-service.service';
import { CommunicationService } from 'src/app/service/communication.service';
import { Subscription } from 'rxjs';
import { LaunchService } from 'src/app/service/launch.service';
import { CreateScraperIntialiserComponent } from '../pop-ups/create-scraper-intialiser/create-scraper-intialiser.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {


  breadcrumbData: any = [
    {
      name: 'Home',
      link: '/',
    },
    {
      name: 'LinkedIn Profile Scraper',
      link: ''
    },
  ]
  dashboardData: any;
  retriveSubscription: Subscription | any;
  dashboardLoader: any = false;
  emptyJob: any = false;
  pageNumber: number = 0;
  nodata: any = false;
  scrollData: boolean = false;



  constructor(
    private router: Router,
    private dialog: MatDialog,
    private jobservice: JobService,
    private launchService: LaunchService,
    private communicationService: CommunicationService
  ) {

  }

  ngOnInit(): void {
    this.retriveSubscription = this.communicationService.callRetriveAllDasboarddata$.subscribe((res: any) => {
      if (res) {
        this.retriveallScrappers()
      }
    })

    this.communicationService.triggerButtonClick(true);
    this.retriveallScrappers()

  }
  ngOnDestroy(): void {
    this.retriveSubscription?.unsubscribe()
  }

  retriveallScrappers() {
    this.dashboardLoader = true
    this.jobservice.retriveAllJobs(1).subscribe((res: any) => {
      this.dashboardLoader = false
      if (res.responseCodeJson.code == 200) {
        this.dashboardData = res.list;
        this.emptyJob = false;
      } else {
        this.emptyJob = true;
      }
    })

  }



  // retriveallScrappers(pageNo?:any) {
  //   let necessarypagenumber = this.pageNumber
  //   if(pageNo != null ){
  //     necessarypagenumber = pageNo

  //   } 
  //   this.dashboardLoader = true
  //   this.jobservice.retriveJobsByPagination(necessarypagenumber,1).subscribe((res:any)=>{
  //     this.dashboardLoader = false
  //     if(res.responseCodeJson.code ==200){
  //       this.pageNumber =1
  //       this.dashboardData = res.list;
  //       if(res.list.length == 0){
  //         this.nodata = true;


  //       }
  //       this.emptyJob = false;
  //     } else{
  //       this.emptyJob = true;
  //     }
  //   })

  // }

  DeleteScrapper(id: any) {
    const dialogRef = this.dialog.open(DeleteAlertComponent, {
      data: {
        id: id
      },
      backdropClass: 'backdrop-background',
    });
    dialogRef.afterClosed().subscribe((res: any) => {
      if (res) {
        this.communicationService.callRetriveDashBoardData(1)
      }
    })


  }

  RenameScrapper(id: any, tittle: any) {
    const dialogref = this.dialog.open(ScrapperTittleIntailiserComponent, {
      data: {
        id: id,
        currentName: tittle
      },
      backdropClass: 'backdrop-background',

    })
    dialogref.afterClosed().subscribe((res: any) => {
      if (res) {
        this.communicationService.callRetriveDashBoardData(1)
      }
    })
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Intl.DateTimeFormat('en-US', options).format(date);
  }

  gotoScrapBase() {
    this.router.navigateByUrl('/scrapbase')
  }
  navigetToScraperdetailsPage(id: any, step: any) {
    // this.router.navigateByUrl(`scrapper-setup/profilestoscrape/${id}`);

    switch (step) {
      case 0:
        this.router.navigateByUrl(`scrapper-setup/profilestoscrape/${id}`);
        break;
      case 1:
        this.router.navigateByUrl(`scrapper-setup/profilestoscrape/${id}`);
        break;
      case 2:
        this.router.navigateByUrl(`scrapper-setup/launchsettings/${id}`);
        break;
      case 3:
        this.router.navigateByUrl(`launching-section/${id}`);
        break;
      default:
        this.router.navigateByUrl(`scrapper-setup/profilestoscrape/${id}`);
        break

    }




  }
  GotoSetup(jobId:any,step:any) {
    this.router.navigateByUrl(`scrapper-setup/profilestoscrape/${jobId}`);


  }

  getClassForJobStatus(statusType: any) {

    switch (statusType) {
      case 'Incomplete setup':
        return 'Incomplete-setup'
      case 'Failed':
        return 'error-status'
      default:
        return 'success-status'

    }

  }

  // onScroll(){
  //   if(this.pageNumber>0){
  //     this.scrollData = true;
  //     this.jobservice.retriveJobsByPagination(this.pageNumber,1).subscribe(
  //       (resp) => {
  //         if (resp.responseCodeJson.code === 200) {
  //           this.dashboardData.push(...resp.list);
  //           this.pageNumber++;
  //           this.scrollData = false;
  //         }
  //       }
  //     )

  //   }
  // }
  openNewScrapperDialog(status: any, type?: any) {
    const dialog = this.dialog.open(CreateScraperIntialiserComponent, {
      data: {
        activechooseBox: status,
        type: type
      },
      backdropClass: 'backdrop-background',
    });
    dialog.afterClosed().subscribe(result => {
      if (result) {
        this.retriveallScrappers()
      }
    });
  }

}
