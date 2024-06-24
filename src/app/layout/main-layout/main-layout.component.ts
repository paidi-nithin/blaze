import { Component, OnInit } from '@angular/core';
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
    private layoutservice:LayoutService,
    private Communicationsevice:CommunicationService
  ){

  }
  ngOnInit(): void {
    this.subscription = this.layoutservice.sidebarstatusdata$.subscribe((res:any) =>{
      this.sidebarstatus = JSON.parse(localStorage.getItem('sidebar') || res)    
      this.setUrl()
    })
    this.sidebarSubscirption = this.Communicationsevice.buttonClick$.subscribe((res:any) =>{
      this.setUrl()
    }) 
    


    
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
