import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CreateScraperIntialiserComponent } from 'src/app/pages/pop-ups/create-scraper-intialiser/create-scraper-intialiser.component';
import { CommunicationService } from 'src/app/service/communication.service';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-details-progress-bar',
  templateUrl: './details-progress-bar.component.html',
  styleUrls: ['./details-progress-bar.component.scss']
})
export class DetailsProgressBarComponent implements OnInit {
  menuItems:any = [
    { name: 'Profiles to scrape', backgroundColor:'#334BFA33',color:'#334BFA', active: true, completed: false },
    // { name: 'Connect to LinkedIn', active: false, completed: false },
    // { name: 'Email discovery', active: false, completed: false },
    // { name: 'Behavior', active: false, completed: false },
    { name: 'Launch settings', backgroundColor:'#20D9D233', color:'#20D9D2', active: false, completed: false },
  ];
  width = 257;
  scrapperId:any;
  routerSegments:any;
  category:any
  progressBarSubscription:Subscription|any;
  constructor(
    public layoutService: LayoutService,
    private router: Router,
    private activateRoute: ActivatedRoute,
    private dialog: MatDialog,
    private CommunicationService:CommunicationService
  ){
    
  }
  ngOnInit(): void {
    this.progressBarSubscription = this.CommunicationService.callSidebarOptions$.subscribe((res:any) =>{
      if(res){
        this.activateTheSidebaroptions(res)

      }
    })
    this.category = this.activateRoute.snapshot.queryParams['category']
    if(this.category){
      this.checkEliminations(this.category)
    }

    this.routerSegments = this.router.url.split('/')
    this.scrapperId = this.routerSegments[this.routerSegments.length -1]
    if(this.router.url.includes('launchsettings')){
      this.activateTheSidebaroptions({name: 'Launch settings'})
    }   
    if(this.router.url.includes('connecttoLinkedIn')){
      this.activateTheSidebaroptions({name: 'Connect to LinkedIn'})

    }
  }

  ngOnDestroy(){
    this.progressBarSubscription?.unsubscribe()
  }
  get getNavStatus(): Boolean {
    let bool = this.layoutService.getSidebarStatus;
    return bool;
  }

  checkEliminations(category:any){
    if (category == 'Withoutcookies') {
      // Remove the second item from the array
      this.menuItems.splice(1, 1);
    }

  }

  GotoSection(tab:any){


    for (let menu of this.menuItems) {
      menu.active = (menu.name === tab.name);
    } 
    const finaltab = tab.name.replace(/\s+/g, '')
    switch (finaltab){
      case 'Profilestoscrape':
        this.router.navigateByUrl(`scrapper-setup/profilestoscrape/${this.scrapperId}`)
      break;
      case 'Launchsettings':
        this.router.navigateByUrl(`scrapper-setup/launchsettings/${this.scrapperId}`)
        break;
      case 'ConnecttoLinkedIn':
        this.router.navigateByUrl(`scrapper-setup/connecttoLinkedIn/${this.scrapperId}`)
      break

    }
    
    
  }

  activateTheSidebaroptions(tab:any){
    for (let menu of this.menuItems) {
      menu.active = (menu.name === tab.name);
    } 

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
