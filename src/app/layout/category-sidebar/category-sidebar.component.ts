import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CreateScraperIntialiserComponent } from 'src/app/pages/pop-ups/create-scraper-intialiser/create-scraper-intialiser.component';
import { CommonService } from 'src/app/service/common.service';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-category-sidebar',
  templateUrl: './category-sidebar.component.html',
  styleUrls: ['./category-sidebar.component.scss']
})
export class CategorySidebarComponent implements OnInit {
  
  oldX = 0;
  width = 240;
  treeLoader: boolean = false;
  sourcesList:any = [
    {
      name:'LinkedIn',
      img: 'linkedin-app-icon.svg'
    },
    
  ]

  constructor(
    public layoutService: LayoutService,
    
    private commonService: CommonService,
    private dialog: MatDialog,
    private router: Router
  ) {
    this.layoutService.sidebar.next(false);
  }

  get getNavStatus(): Boolean {
    let bool = this.layoutService.getSidebarStatus;
    return bool;
  }

  ngOnInit(): void {
    
  }

  getIcon(type: string): string {
    return this.commonService.getIcon(type);
  }
  openArchive() {
    this.router.navigateByUrl('archive');
  }

  openTrash() {
    this.router.navigateByUrl('trash');
  }

  openNewScrapperDialog(status:any){
    const dialog = this.dialog.open(CreateScraperIntialiserComponent, {

      data:{
        activechooseBox:status

      },
      backdropClass: 'backdrop-background',
    });
    dialog.afterClosed().subscribe(result =>{
      if(result){
        
      }
    })
  }

  

  



  

  

  


}


