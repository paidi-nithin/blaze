import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CommunicationService } from 'src/app/service/communication.service';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent implements OnInit {
  subscription:Subscription|any;
  sidebarstatus:any;
  sidebarSubscirption:Subscription|any
  
  WindowUrl:any = '';
  constructor(
    public layoutservice:LayoutService,
    private Communicationsevice:CommunicationService,
    private router:Router,
    private activatedRoute:ActivatedRoute,
    
  ){

  }
  ngOnInit(): void {
   

    let userObj = localStorage.getItem('usrCompObj')
    ? JSON.parse(localStorage.getItem('usrCompObj') || '')
    : '';
  if (userObj.companyId && userObj.token && userObj.userId) {
    // this.router.navigate([`#/work-campaign-base`]);
  } else {
    // localStorage.removeItem('activeCampaign');
  }


    
  }

  ngOnDestroy(){
    this.sidebarSubscirption?.unsubscribe()
    this.subscription?.unsubscribe()

  }
  setUrl(){
    this.WindowUrl = window.location.href
    console.log(this.WindowUrl)
  }



  get getNavStatus() {
    let bool: Boolean = this.layoutservice.sidebar.value;
    return bool;
  }

}
