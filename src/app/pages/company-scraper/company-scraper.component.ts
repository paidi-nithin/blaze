import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CommunicationService } from 'src/app/service/communication.service';
import { JobService } from 'src/app/service/job-service.service';
import { LaunchService } from 'src/app/service/launch.service';
import { DeleteAlertComponent } from '../pop-ups/delete-alert/delete-alert.component';
import { ScrapperTittleIntailiserComponent } from '../pop-ups/scrapper-tittle-intailiser/scrapper-tittle-intailiser.component';
import { CreateScraperIntialiserComponent } from '../pop-ups/create-scraper-intialiser/create-scraper-intialiser.component';

@Component({
  selector: 'app-company-scraper',
  templateUrl: './company-scraper.component.html',
  styleUrls: ['./company-scraper.component.scss']
})
export class CompanyScraperComponent {

  pagenumber:any = 0;
  breadcrumbData: any = [
    {
      name: 'Home',
      link: '/',
    },
    {
      name: 'LinkedIn Company Scraper',
      link: '/linkedin-company-scraper'
    },
  ]
  dashboardData: any;
  retriveSubscription:Subscription|any;
  dashboardLoader:any=false;
  emptyJob:any=false
  constructor(
    private router: Router,
    private dialog: MatDialog,
    private jobservice: JobService,
    private launchService:LaunchService,
    private communicationService:CommunicationService
  ) {

  }
  
  ngOnInit(): void {
    this.retriveSubscription = this.communicationService.callRetriveAllDasboarddata$.subscribe((res:any) =>{
      if(res){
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
    this.jobservice.retriveAllJobs(2).subscribe((res:any)=>{
      this.pagenumber++
      this.dashboardLoader = false
      if(res.responseCodeJson.code ==200){
        this.dashboardData = res.list;
        this.emptyJob = false;
      } else{
        this.emptyJob = true;
      }
    })

  }

  DeleteScrapper(id:any) {
    const dialogRef = this.dialog.open(DeleteAlertComponent, {
      data: {
        id: id
      },
      backdropClass: 'backdrop-background',
    });
    dialogRef.afterClosed().subscribe((res:any) =>{
      if(res){
      this.communicationService.callRetriveDashBoardData(2)
      }
    })


  }

  RenameScrapper(id:any,tittle:any) {
    const dialogref = this.dialog.open(ScrapperTittleIntailiserComponent, {
      data: {
        id: id,
        currentName:tittle
      },
      backdropClass: 'backdrop-background',

    })
    dialogref.afterClosed().subscribe((res:any) =>{
      if(res){
      this.communicationService.callRetriveDashBoardData(2)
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
  navigetToScraperdetailsPage(id:any,step:any){
    

    switch (step){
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

  gotoscraper(id:any,step:any){
    this.router.navigateByUrl(`scrapper-setup/profilestoscrape/${id}`);
  }

  getClassForJobStatus(statusType:any){

    switch (statusType){
      case 'Incomplete setup':
        return 'Incomplete-setup'
      case 'Failed':
        return 'error-status'
      default:
        return 'success-status'

    }

  }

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

  onScroll(){
    console.log("triggeed")
    this.pagenumber++
  }


}
