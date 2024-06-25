import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CreateScraperIntialiserComponent } from 'src/app/pages/pop-ups/create-scraper-intialiser/create-scraper-intialiser.component';
import { DeleteAlertComponent } from 'src/app/pages/pop-ups/delete-alert/delete-alert.component';
import { SearchScraperComponent } from 'src/app/pages/pop-ups/search-scraper/search-scraper.component';
import { CommonService } from 'src/app/service/common.service';
import { CommunicationService } from 'src/app/service/communication.service';
import { JobService } from 'src/app/service/job-service.service';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.scss', '../../../assets/styles/default-modal-style.scss']
})
export class SideBarComponent implements OnInit, OnDestroy {

  oldX = 0;
  dataRetrivecall: Subscription | any;
  expanded: boolean = true;
  width = 240;
  jobsList: any = [];
  empty: any = true;
  treeloader: any = false;
  jobId: any;

  sourcesList: any = [
    {
      name: 'LinkedIn Profile Scraper',
      img: 'linkedin-app-icon.svg',
      active: false,
      expand: false,
      scrappersList: [],
      loader: false,
      type: 1,
      errorMsg: 'You haven’t added any scrapers'
    },
    {
      name: 'LinkedIn Company Scraper',
      img: 'linkedin-app-icon.svg',
      active: false,
      expand: false,
      loader: false,
      scrappersList: [],
      type: 2,
      errorMsg: 'You haven’t added any scrapers'
    }
  ]

  constructor(
    public layoutService: LayoutService,
    private commonService: CommonService,
    private jobService: JobService,
    private dialog: MatDialog,
    private router: Router,
    private activateRoute: ActivatedRoute,
    private communicationService: CommunicationService
  ) { }

  get getNavStatus(): Boolean {
    let bool = this.layoutService.getSidebarStatus;
    return bool;
  }

  

  ngOnInit(): void {
    const sidebarDataString = localStorage.getItem('sidebarData');
    if (sidebarDataString) {
      this.sourcesList = JSON.parse(sidebarDataString);
    } else {
      localStorage.setItem('sidebarData', JSON.stringify(this.sourcesList));
    }

    this.dataRetrivecall = this.communicationService.callRetriveAllDasboarddata$.subscribe((res: any) => {
      if (res) {
        this.retriveAllJobs(res)
      }
    });

    this.SetActiveSourceProperty();
  }

  ngOnDestroy(): void {
    this.dataRetrivecall?.unsubscribe();
  }

  SetActiveSourceProperty() {
    const route = window.location.href;
    
    if (route.includes('linkedin-company-scraper')) {
      this.sourcesList.forEach((source: any) => {
        source.active = source.type === 2;
      });
    } else {
      this.sourcesList.forEach((source: any) => {
        source.active = source.type === 1;
      });
    }

    localStorage.setItem('sidebarData', JSON.stringify(this.sourcesList));
  }

  retriveAllJobs(type: any) {
    this.sourcesList[type - 1].loader = true;
    this.jobService.retriveAllJobs(type).subscribe((res: any) => {
      this.empty = false;
      this.sourcesList[type - 1].loader = false;
      if (res.responseCodeJson.code == 200) {
        this.jobsList = res.list.map((job: any) => ({
          ...job,
          active: false
        }));
        this.sourcesList[type - 1].scrappersList = this.jobsList;
      } else {
        this.sourcesList[type - 1].scrappersList = []
        this.empty = true;
      }
      localStorage.setItem('sidebarData', JSON.stringify(this.sourcesList));
    });
  }

  getIcon(type: string): string {
    return this.commonService.getIcon(type);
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
        this.retriveAllJobs(result.type)
      }
    });
  }

  toggle(name: string, event?: any) {
    if (event) {
      event.stopPropagation();
    }
    this.sourcesList.forEach((source: any) => {
      if (source.name === name) {
        source.expand = !source.expand;
        if (source.expand) {
          this.retriveAllJobs(source.type);
        }
      }
    });
    localStorage.setItem('sidebarData', JSON.stringify(this.sourcesList));
  }

  navigtetoTheScraper(id: any, step: any,jobtype:any) {
    this.sourcesList.forEach((source: any) => {
      source.active = source.type === jobtype;
      
    });
    localStorage.setItem('sidebarData', JSON.stringify(this.sourcesList));
    for (let eachsource in this.sourcesList){
      this.sourcesList[eachsource].scrappersList.forEach((eachjobscrapper: any) => {
        eachjobscrapper.active = eachjobscrapper.jobId === id;
      });

    }
    
    
    this.communicationService.callingdataFromSidebar(id)
    switch (step) {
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
        break;
    }
  }

  

  callindashboard(name: any, type: any) {
    this.sourcesList.forEach((source: any) => {
      source.active = source.name === name;
    });
    switch (type) {
      case 1:
        this.router.navigateByUrl(``);
        break;
      case 2:
        this.router.navigateByUrl(`/linkedin-company-scraper`);
        break;
    }
  }

  addScrapperinaCatregory(event: any, type: any) {
    event?.stopPropagation();
    this.openNewScrapperDialog(false, type);
  }

  openSearchCampaign() {
    const dialog = this.dialog.open(SearchScraperComponent, {
      backdropClass: 'backdrop-background',
    });
    dialog.afterClosed().subscribe(result => {
      // Handle after dialog close actions if needed
    });
  }

  
}
