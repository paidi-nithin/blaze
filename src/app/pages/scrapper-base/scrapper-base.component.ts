import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { TermsOfServiceComponent } from 'src/app/auth/terms-of-service/terms-of-service.component';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { CommunicationService } from 'src/app/service/communication.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { CreateScraperIntialiserComponent } from '../pop-ups/create-scraper-intialiser/create-scraper-intialiser.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-scrapper-base',
  templateUrl: './scrapper-base.component.html',
  styleUrls: ['./scrapper-base.component.scss']
})
export class ScrapperBaseComponent implements OnInit {

  breadcrumbData:any=[]
  scrapbaseData:any = []

  constructor(
    private router: Router,
    private communicationService:CommunicationService,
    private toastNotification : ToastNotificationService,
    private dialog: MatDialog,
  ){


  }


  ngOnInit(): void {
    this.communicationService.triggerButtonClick(true);
    
    this.breadcrumbData = [
      {
        name: 'Home',
        link: '/',
      },
      {
        name: 'Scrapbase',
        link: '/'
      },
    ];


    this.scrapbaseData = [
      {
        id:1,
        name: 'LinkedIn Profile Scraper',
        categoryStatus:'With out cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!',
        jobtype:1
      },
      {
        id:1,
        name: 'LinkedIn Profile Scraper',
        categoryStatus:'With out cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!',
        jobtype:1
      },
      {
        id:1,
        name: 'LinkedIn Company Scraper',
        categoryStatus:'With out cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!',
        jobtype:2
      },
      {
        id:1,
        name: 'LinkedIn Company Scraper',
        categoryStatus:'With out cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!',
        jobtype:2
      },
      {
        id:1,
        name: 'LinkedIn Company Scraper',
        categoryStatus:'With out cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!',
        jobtype:2
      },
      {
        id:1,
        name: 'LinkedIn Company Scraper',
        categoryStatus:'With out cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!',
        jobtype:2
      },
      {
        id:1,
        name: 'LinkedIn Company Scraper',
        categoryStatus:'With out cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!',
        jobtype:2
      },
      {
        id:1,
        name: 'LinkedIn Company Scraper',
        categoryStatus:'With out cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!',
        jobtype:2
      },
      
     
      
    ]
  }

  navigateToDetils(id:any,categoryStatus:any,jobtype:any){
    this.openNewScrapperDialog(jobtype)
    
  }

  openNewScrapperDialog(jobtype:any){
    const dialog = this.dialog.open(CreateScraperIntialiserComponent, {
      
      data:{
        sendId:true,
        activechooseBox:false,
        type:jobtype
      },

      backdropClass: 'backdrop-background',
      
    });
    
  }

  GotoDashBoard(){
    this.router.navigateByUrl(``)
  }

}
