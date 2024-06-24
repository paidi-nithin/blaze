import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { LayoutService } from 'src/app/service/layout.service';
import { CommonService } from 'src/app/service/common.service';
import { UserInfoService } from 'src/app/service/user-info.service';
import { ProfileComponent } from 'src/app/pages/profile/profile.component';
import { LogoutAddNewProfileComponent } from 'src/app/shared/logout-add-new-profile/logout-add-new-profile.component';

@Component({
  selector: 'app-sidemenu',
  templateUrl: './sidemenu.component.html',
  styleUrls: ['./sidemenu.component.scss']
})
export class SidemenuComponent {
  private subscription: Subscription | undefined;
   faqSection: any;
   isUserImagePresent: boolean = false;
   userInitials = "";
   userImage =  "";
   isProfileLoaded: boolean = false;
   windowurl:any;

   userObj = localStorage.getItem('usrCompObj') ?JSON.parse(localStorage.getItem('usrCompObj') || '') : '';
   token = this.userObj.token;




  menuItem: any[] = [
    {
      name: 'Blaze',
      icon: 'send',
      link: 'https://blaze.alore.io/login',
    },
    {
      name: 'Campaign',
      icon: 'document',
      link: 'https://campaign.alore.io/',
    },
    {
      name: 'Scrapper',
      icon: 'mail',
      link: 'https://scrapper.alore.io/',
    },
    {
      name: 'Database',
      icon: 'folder',
      link: 'https://database.alore.io/',
    },
    
    {
      name: 'Table',
      icon: 'search',
      link: 'http://app.alore.io/',
    },
  ];



  constructor(
    public layoutService: LayoutService,
    private commonService: CommonService,
    private router: Router,
    private dialog: MatDialog,
    private userInfoService: UserInfoService
  ) {}

  ngOnInit(): void {
    
    

    this.subscription = this.userInfoService.methodCalled$.subscribe(() => {
      this.getuserprofileimage();
    });
    this.screenurl()

    this.getuserprofileimage()

   
  }

  getuserprofileimage(){
    this.userInfoService.getUserProfileImage().subscribe((resp: any) => {
        
      if(resp.responseCodeJson.code === 200){
        this.userImage = resp.object.profilePicture;

        if(this.userImage != ""){
            this.isUserImagePresent = true;
        }

        else{
            this.userInitials = resp.object.firstName.charAt(0) + resp.object.lastName.charAt(0);
        }
        
        this.isProfileLoaded = true;
      }
    })
  }

  screenurl(){
    this.windowurl = this.router.url.toString()
  }



  getIcon(type: string): string {
    return this.commonService.getIcon(type);
  }

  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }

  redirect(menuName: string) {
    switch (menuName) {
      case 'Campaign':
        this.router.navigate(['Campaign']);
        break;

      default:
        break;
    }
  }

  get getNavStatus() {
    let bool: Boolean = this.layoutService.getSidebarStatus;
    return bool;
  }

  openProfile() {
    const dialogRef = this.dialog.open(ProfileComponent, {

    })
  }

  userProfile(){
    this.router.navigate(['userProfile'])
  }

  doLogout() {

    const dialogRef = this.dialog.open(LogoutAddNewProfileComponent, {
      backdropClass: 'backdrop-background',
  
    })
    // const alert = this.layoutService.openAlertDialog(
    //   'You are attempting to log out of Scrapper',
    //   'Are you sure want to logout ?',
    //   true,
    //   'number_Mail_Icon',
    //   'Log out',
    //   false
    // );
    // alert.afterClosed().subscribe((result: any) => {
    //   if (result) {
    //     this.layoutService.doLogout();
    //   }
    // });
  }

  redirectToUrl(url : string) {
    window.location.href = url
  }


  toggleSidebar(){
    this.layoutService.updateSidebarStatus(!this.getNavStatus);
    
  }
}
