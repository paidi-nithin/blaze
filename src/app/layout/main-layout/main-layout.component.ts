import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { WelcomeDialogComponent } from 'src/app/pages/pop-ups/welcome-dialog/welcome-dialog.component';
import { AuthService } from 'src/app/service/auth.service';
import { CommunicationService } from 'src/app/service/communication.service';
import { LayoutService } from 'src/app/service/layout.service';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent implements OnInit {
  subscription:Subscription|any;
  sidebarstatus:any;
  sidebarSubscirption:Subscription|any;
  userObj: any = {};
  
  WindowUrl:any = '';
  constructor(
    public layoutservice:LayoutService,
    private Communicationsevice:CommunicationService,
    private router:Router,
    private activatedRoute:ActivatedRoute,
    private authservice:AuthService,
      private dialog: MatDialog,
    
  ){
    this.validate();

  }
  ngOnInit(): void {

    
   
    if(window.location.href == environment.homePageUrl || window.location.href == 'http://localhost:4200/' || window.location.href == 'https://blaze-test.alore.io/') { 
      this.router.navigate(['#/work-campaign-base'])
    }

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

  validate(){
    let token =JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token 
    this.authservice.validateUser(token).subscribe((resp) => {
    
      if (resp.responseCodeJson.code === 200) {
        this.userObj = resp.object;
        const userobject =   JSON.parse(localStorage.getItem('usrCompObj') || '');
        const userData = {
          ...userobject,
          onboarding:resp.object.onboarding
        };

        localStorage.setItem('usrCompObj',JSON.stringify(userData));
        const onboardingStatus = resp.object.onboarding;
        if (onboardingStatus != 1) {
          this.openProductTourPopUp()
        }
      
        // setTimeout(() => this.isAuthorized = true,500);sideOpen
      }
    });
  }

  
  openProductTourPopUp() {
    const dailogref = this.dialog.open(WelcomeDialogComponent, ({
      backdropClass: 'backdrop-background',
    }))

    dailogref.afterClosed().subscribe((result: any) => {
      if (result == 'start') {
        // this.communicationService.callingDataFromUserSetupSideBar(true);
      }

    })


  }



}
