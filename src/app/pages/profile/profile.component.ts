import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { UserInfoService } from 'src/app/service/user-info.service';
import { DeleteAccountdialogComponent } from '../pop-ups/delete-accountdialog/delete-accountdialog.component';
import { CommonService } from 'src/app/service/common.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent {
  private subscription: Subscription | undefined;
  breadcrumbData: any[]=[];
  disabledButton: boolean = false;
  tabLayoutActive: number = 0;
  activityList: [] = [];
  userInfo: {} = {};
  email: string = "";
  isActivityLoaded: boolean = false;
  isUserInfoLoaded: boolean = false;
  lastPasswordChangeDate: string = "";
  loader: boolean = true;
  
  constructor(
    private userInfoService: UserInfoService,
    private dialog: MatDialog,
    private commonService: CommonService,
    
  ) { }

  

  ngOnInit(): void {
    this.subscription = this.userInfoService.methodCalled$.subscribe(() => {
      this.getUserProfile();
    });
    this.commonService.currentSource='';
    this.commonService.currentCampaignId=''

    this.breadcrumbData = [
      {
        name: 'Home',
        link: '#/work-campaign-base',
      },
      {
        name: 'Profile',
        link: '/userProfile'
      },
    ];
    this.loader = true
    this.getActivityData();
    this.getUserProfile();
  }
  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  onTabLayoutClick(index: number): void {
    this.tabLayoutActive = index;
  }

  getActivityData() {
    
    this.userInfoService.getUserActivity().subscribe(
      (resp: any) => {
       
        if (resp.responseCodeJson.code === 200) {
          this.activityList = resp.list;

          resp.list.every((element: any) => {
              if(element.activityType == 2 || element.activityType == 3){
                this.lastPasswordChangeDate = element.activityDate;
                return false;
              }
              return true;
          });  
          this.isActivityLoaded = true;
        }    
      }
    )
  }

  getUserProfile(){
    this.userInfoService.getUserProfile().subscribe((resp: any)=>{
      this.loader = false;
      if(resp.responseCodeJson.code === 200){
        
        this.userInfo = {
        "userName" : resp.object?.firstName+" "+resp.object?.lastName,
        "position" :  resp.object?.jobTitle,
        "companyName": resp.object?.companyName,
        "linkedIn": resp.object?.linkedinURL,
        "twitter": resp.object?.twitterURL,
        "companyUrl": resp.object?.companyURL,
        "phone": resp.object?.phoneNumber,
        "timeZone": resp.object?.timeZone,
        "userImageUrl": resp.object?.profilePicture,
        
        }

        this.email= resp.object?.emailId,
        this.isUserInfoLoaded = true;

      }
    });
  }
  removeProfile(){
    const dialog = this.dialog.open(DeleteAccountdialogComponent, {
      
      backdropClass: 'backdrop-background',
    });
  }

  

}
