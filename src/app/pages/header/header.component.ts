import { Component, Input, OnInit } from '@angular/core';
import { ScrapperTittleIntailiserComponent } from '../pop-ups/scrapper-tittle-intailiser/scrapper-tittle-intailiser.component';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent  implements OnInit{
  @Input() breadcrumbdata: any;
  breadcrumbData:any;
  scrapperId:any;
  routingPath:any=''
  
  



  constructor(
    private activateRoute: ActivatedRoute,
    private dialog: MatDialog,
    private rotuter:Router
  ){


  }

  ngOnInit(): void {
  this.routingPath = this.activateRoute.snapshot.url[0].path

 this.scrapperId = this.activateRoute.snapshot.params['id']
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
        link:`scrapper-details/${this.scrapperId}`
      }
    ];
  }

  openTittleIntailiser(){
    const dialogref = this.dialog.open(ScrapperTittleIntailiserComponent,{
      data: {
        id:''
      },
      backdropClass: 'backdrop-background',

    })
  }
}
