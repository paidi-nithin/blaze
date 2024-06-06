import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CommunicationService } from 'src/app/service/communication.service';
import { DownloadDataComponent } from '../pop-ups/download-data/download-data.component';
import { ThemePalette } from '@angular/material/core';
import { ProgressBarMode } from '@angular/material/progress-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-launching-page',
  templateUrl: './launching-page.component.html',
  styleUrls: ['./launching-page.component.scss']
})
export class LaunchingPageComponent implements OnInit {
  breadcrumbData:any=[]
  showLaunchButton:any = false;
  activeTab: string = '';
  color: ThemePalette = 'primary';
  mode: ProgressBarMode = 'determinate';
  value = 20;
  bufferValue = 25;
  tabs: any[] = [
    {
      label: 'Results',
      icon: '#settings',
    },
    
    {
      label: 'Leads',
      icon: '#receipt',
    },
    {
      label: 'Activity',
      icon: '#activity',
    },
    

  ];
  constructor(
    private Communicationserice:CommunicationService,
    private dialog: MatDialog,
    private router: Router,

  ){

  }

  ngOnInit(): void {
    // throw new Error('Method not implemented.');
    
  
    this.Communicationserice.triggerButtonClick(true)

    this.activeTab = "Results"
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
        link:`scrapper-details/1`
      },
      {
        name:'Launch',
        link:''
      }
    ];
    
  }

  onTabChanged(tab: any) {
    this.activeTab = tab.label;
  }


  launchData(status:any){
    this.showLaunchButton = status
  }

  downloadResults(){
    const dialogRef = this.dialog.open(DownloadDataComponent, {
      data: {
        url:""
      },
      backdropClass: 'backdrop-background',
    });
  }
  GotoDashBoard(){
    this.router.navigateByUrl(`dashboard`)
  }

}
