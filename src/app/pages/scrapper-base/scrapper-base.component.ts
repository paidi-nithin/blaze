import { Component, OnInit } from '@angular/core';
import { Route, Router } from '@angular/router';
import { CommunicationService } from 'src/app/service/communication.service';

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
    private communicationService:CommunicationService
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
        name: 'Scrap Base',
        link: '/'
      },
    ];


    this.scrapbaseData = [
      {
        id:1,
        name: 'Linked In Profile Scrapper',
        categoryStatus:'With out cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!'
      },
      {
        id:2,
        name: 'Linked In Profile Scrapper',
        categoryStatus:'With cookies',
        description: 'Scrape all the available data from LinkedIn profiles, including emails!'
      },
     
      
    ]
  }

  navigateToDetils(id:any,categoryStatus:any){
    // call the url function
    const category = categoryStatus.replace(/\s+/g, '')

    this.router.navigateByUrl(`scrapper-setup/profilestoscrape/${id}?category=${category}`);
    
  }

  GotoDashBoard(){
    this.router.navigateByUrl(`dashboard`)
  }

}
