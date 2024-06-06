import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/service/common.service';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.scss']
})
export class SideBarComponent implements OnInit {
  
  oldX = 0;
  width = 250;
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

  

  



  

  

  


}
