import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { UserCompObj } from 'src/app/model/user-comp-obj';
import { AuthService } from 'src/app/service/auth.service';

@Component({
  selector: 'app-check-login',
  templateUrl: './check-login.component.html',
  styleUrls: ['./check-login.component.scss']
})
export class CheckLoginComponent implements OnInit {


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
    this.authService.validateUser(token).subscribe((resp:any) =>{
      if (resp.object.userId && resp.object.companyId) {
        const usrCompObj: UserCompObj = {
          companyId: resp.object.companyId,
          userId: resp.object.userId,
          token: token
        }
        localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
        this.router.navigateByUrl('');
      }
      
    })



  }
  



}
