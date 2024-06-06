import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DeleteAlertComponent } from '../pop-ups/delete-alert/delete-alert.component';
import { ScrapperTittleIntailiserComponent } from '../pop-ups/scrapper-tittle-intailiser/scrapper-tittle-intailiser.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {


  breadcrumbData:any = [
    {
      name: 'Home',
      link: '/',
    },
    {
      name: 'Dashboard',
      link: ''
    },
  ]
  dashboardData:any;
  constructor(
    private router :Router,
    private dialog: MatDialog,
  ){

  }
  ngOnInit(): void {
   


    this.dashboardData =[
      {
        imgUrl : "../../../assets/icons/linkedin-app-icon.svg",
        Tittle: 'Scrapper-1',
        status: "Success",
        scrapperUsed:'LinkedIn profile Scrapper',
        FrequencyType: 'Launch Manually'


      },
      {
        imgUrl : "../../../assets/icons/linkedin-app-icon.svg",
        Tittle: 'Scrapper-1',
        status: "Error",
        scrapperUsed:'LinkedIn profile Scrapper',
        FrequencyType: 'Launch Manually'


      }
    ]
   
  }

  DeleteScrapper(){
    const dialogRef = this.dialog.open(DeleteAlertComponent, {
      data: {
        id:''
      },
      backdropClass: 'backdrop-background',
    });

  }

  RenameScrapper(){
    const dialogref = this.dialog.open(ScrapperTittleIntailiserComponent,{
      data: {
        id:''
      },
      backdropClass: 'backdrop-background',

    })
  }

}
