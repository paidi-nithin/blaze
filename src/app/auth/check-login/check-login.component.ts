import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserCompObj, userLocal } from 'src/app/model/user-comp-obj';
import { AuthService } from 'src/app/service/auth.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-check-login',
  templateUrl: './check-login.component.html',
  styleUrls: ['./check-login.component.scss']
})
export class CheckLoginComponent implements OnInit {
  userlist: any[] = [];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService
  ) { }






  ngOnInit(): void {
   const tokenParam = this.route.snapshot.queryParamMap.get('token');
   console.log(tokenParam)
   if(tokenParam){
    this.verifyUser(tokenParam )


   }
  }

  verifyUser(token:any){
    if (localStorage.getItem("userAccountLists")) {
      this.userlist = JSON.parse(localStorage.getItem("userAccountLists")!);
      this.userlist = [...new Set(this.userlist)];
    } else {
      this.userlist = [];
    }
    this.authService.validateUser(token).subscribe((resp:any) =>{
      if (resp.object.userId && resp.object.companyId) {
        const usrCompObj: UserCompObj = {
          companyId: resp.object.companyId,
          userId: resp.object.userId,
          token: token,
          onboarding: resp.object.onboarding
        }
        const userCompTemp: userLocal = {
          companyId: resp.object.companyId,
          userId: resp.object.userId,
          token: token,
          onboarding: resp.onboarding
        }

        if (this.userlist.length == 0) {
          this.userlist.push(userCompTemp); 
          this.userlist = [...new Set(this.userlist)];
        } else {
          this.closeTheTreeData()
          this.userlist.forEach((obj: any) => {
            if (obj.userId == userCompTemp.userId) {
              this.userlist = [...new Set(this.userlist)];
            } else {
              this.userlist.push(userCompTemp);
              // this.userlist = [...new Set(this.userlist)];
              this.userlist = [...new Set(this.userlist)];
         
            }
          });
        }
        this.setUserList();
        let userList = localStorage.getItem('userAccountLists') ? JSON.parse(localStorage.getItem('userAccountLists') || '') : '';
        localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
        // this.router.navigateByUrl('/#/work-campaign-base');
        this.router.navigate([`#/work-campaign-base`]);
      }
      else {
        this.redirectToLogin('User not verified')
      }
      
    })



  }
  setUserList(){
    localStorage.setItem('userAccountLists', JSON.stringify(this.userlist));
  }
  redirectToLogin(message: string) {
    localStorage.removeItem('usrCompObj');
    this.router.navigateByUrl(environment.loginPageUrl);
  }

  closeTheTreeData(){
    const sidebarDataString = localStorage.getItem('sidebarData');
      if (sidebarDataString) {
        let sourcesList = JSON.parse(sidebarDataString);
        sourcesList = sourcesList.map((source: any) => ({
          ...source,
          expand: false  // Set expand to false for each object
        }));
        localStorage.setItem('sidebarData', JSON.stringify(sourcesList));
      }
  }
  



}
