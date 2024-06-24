import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { environment } from 'src/environments/environment.prod';
import { UserCompObj } from '../model/user-comp-obj';
import { AlertComponent } from '../alert/alert.component';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {

  sidebar = new BehaviorSubject<Boolean>(true);
  sidebarStatusUpdate = new BehaviorSubject<boolean>(true);
  sidebarstatusdata$: Observable<any> = this.sidebarStatusUpdate.asObservable();
  campaignAccess = new BehaviorSubject<string>('');
  notificatioNTrigger = new BehaviorSubject<boolean>(true);
  databaseBadge = new BehaviorSubject<number>(0);
  templateList = new BehaviorSubject<any[]>([]);
  databaseHeader = new BehaviorSubject<any[]>([]);
  databaseHeaderOrigin = new BehaviorSubject<any[]>([]);
  tickCampaignDetail = new BehaviorSubject<boolean>(true);
  private triggerMultProspectSelection = new Subject<boolean>();
  triggerMultProspectSelectionObservable$ = this.triggerMultProspectSelection.asObservable();

  constructor(
    private dialog: MatDialog,
    public router: Router,
    private httpClient: HttpClient
  ) { }



  MultiDeleteProspects(status:boolean) {
    this.triggerMultProspectSelection.next(status);
  }

  updateSidebarStatus(sidebarStatus: boolean) {
  localStorage.setItem('sidebar', JSON.stringify(sidebarStatus));
    this.sidebarStatusUpdate.next(sidebarStatus);
  }

  get getSidebarStatus(): boolean {
    if (localStorage.getItem('sidebar')) {      
      return JSON.parse(localStorage.getItem('sidebar') || '{}')
    } else {
      return false
    }
  }

  openAlertDialog(
    subHeading: string,
    message: string,
    isMandatory: boolean,
    img: string,
    title?: string,
    subtext?:any,
    buttonsstatus?:any
  ) {
    return this.dialog.open(AlertComponent, {
      data: {
        message: message,
        isMandatory: isMandatory,
        subHeading: subHeading,
        textbreak:subtext,
        img: img,
        title: title,
        hideFunctionalButtons:buttonsstatus
      },
      panelClass: 'alert-dialog',
      backdropClass: 'backdrop-background'
    });
  }



  saveLogOutActivity(type:any) {
    let token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const customHeader = {
      headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        token,
      )
    };

    return this.httpClient.post(`https://auth.alore.io:9090/activity/save?type=${type} `, {}, customHeader)
  }

  doLogout(redirectToHome: boolean = false) {
    const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '');
     let usrList = JSON.parse(localStorage.getItem('userAccountLists') || '');
     usrList = usrList.filter((data: any) => data.userId !== usrCompObj.userId);
     localStorage.setItem('userAccountLists', JSON.stringify(usrList));
   
     if (usrList.length >= 1) {
       this.changeUser(usrList[0]);
       if (redirectToHome) {
         this.router.navigate(['']);
       }
     } else {
       localStorage.clear();
       this.router.navigate(['login']);
     }
   }

   changeUser(userData: any) {
    const usrCompObj = {
      companyId: userData.companyId,
      token: userData.token,
      userId: userData.userId,
    }
    localStorage.setItem('usrCompObj', JSON.stringify(usrCompObj));
    // const userName = this.uppercaseFirstLetter(userData.firstName) + ' ' + this.uppercaseFirstLetter(userData.lastName)
  }

  uppercaseFirstLetter(str: string) {
    var firstLetter = str.substr(0, 1);
    return firstLetter.toUpperCase() + str.substr(1);
  }

  get usrCompObj(): UserCompObj {
    return JSON.parse(localStorage.getItem('usrCompObj') || '{}')
  }

  getUserPlan():Observable<any>{
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set('Authorization','Bearer ' + token)
    }
    return this.httpClient.get('https://auth.alore.io:9090/planDetails/getUserPlan', httpOptions)
  }

  validateUser(): Observable<any> {
    const token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    const httpOptions = {
      headers: new HttpHeaders().set('Authorization','Bearer ' + token)
    }
    return this.httpClient.get(
      environment.coreBackendUrl + `/user/validate`,httpOptions
    );
  }

  
}
