import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(
    private httpClient: HttpClient,
  ) { }

  getAllUser(): Observable<any> {
    return this.httpClient.get(
      `${environment.coreBackendUrl}/user/getAllUsers`
    );
  }

  getSharedUserList(campaignId:string) {
    let params = new HttpParams().set(
      'campaignId',
      campaignId
      
    );

    return this.httpClient.get(
      `${environment.coreBackendUrl}/share/getSharedUsersList?${params}`
    );
  }

  shareCampaign(payload : any,campaignId:any) {
    let params = new HttpParams().set(
      'campaignId',
      campaignId
      
    );

    return this.httpClient.post(
      `${environment.coreBackendUrl}/share/shareCampaignList?${params}`,
      payload
    );
  }

  shareCampaignWithEmail(payload: any){
    return this.httpClient.post(
      `${environment.coreBackendUrl}/shareExternal/giveAccess`,
      payload
    );
  }


  updateUserPermission(payload : any[]) {
    return this.httpClient.post(
      `${environment.coreBackendUrl}/permission/updateList`,
      payload
    );
  }

  unshareTeammates(payload : any[]){
    return this.httpClient.post(
      `${environment.coreBackendUrl}/share/unShareList`,
      payload
    );
  }

  UpdateonboardStatus() {
    let userData = JSON.parse(localStorage.getItem('usrCompObj') || '{}');
    
    return this.httpClient.post(
      environment.coreBackendUrl + '/onboarding/completed',
      {}
    );
  }

}
