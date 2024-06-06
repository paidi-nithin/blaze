import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { ScrapperTittleIntailiserComponent } from '../pop-ups/scrapper-tittle-intailiser/scrapper-tittle-intailiser.component';

@Component({
  selector: 'app-scrapper-details',
  templateUrl: './scrapper-details.component.html',
  styleUrls: ['./scrapper-details.component.scss']
})

export class ScrapperDetailsComponent implements OnInit {

  breadcrumbData:any;
  scrapperId:any;
  



  constructor(
    private activateRoute: ActivatedRoute,
    private dialog: MatDialog,
  ){


  }

  ngOnInit(): void {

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
    const dialog = this.dialog.open(ScrapperTittleIntailiserComponent)

  }

}
