import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Subject } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class CommonService implements OnInit {

  currentCampaignId:any = '';
  currentSource:any = '';
  loader:any=false;

  private callForRemovethecampaign = new Subject<any>();
  callForRemovethecampaignObservable$ = this.callForRemovethecampaign.asObservable();

  private callForUpdatethecampaign = new Subject<any>();
  callForUpdatethecampaignObservable$ = this.callForUpdatethecampaign.asObservable();

  private callForgetData = new Subject<any>();
  callForretrivingthecampaignObservable$ = this.callForgetData.asObservable();

  constructor( 
    private httpClient:HttpClient,
    private router:Router,
    private activatedRoute:ActivatedRoute
  ) {}



  ngOnInit(): void {
    
  }

    getFormattedSourceName(source: string): string {
      // If source is empty or undefined, return default
      if (!source) {
        return 'Work Campaign Base';
      }
  
      // Handle specific source values
      switch (source) {
        case 'work-campaign-base':
          return 'Work Campaign Base';
        case 'my-fav':
          return 'My Favorite';
        case 'shared-with-me':
          return 'Shared with me';
        case 'shared-by-me':
          return 'Shared by me';
        case 'my-campaign-base':
          return 'My Campaign Base';
        default:
          // For any other value, convert from kebab-case to Title Case
          return source
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
      }
    }



setNumOrdering(num: number): string {
  if (+num === 1) {
    return 'st';
  }

  if (+num === 2) {
    return 'nd';
  }

  if (+num === 3) {
    return 'rd';
  }

  return 'th';
}

getUserProfileImage(){

  let token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
  
  const customHeader = {
      headers: new HttpHeaders().set(
      'Authorization',
      'Bearer ' +
      token,
  )};

  return this.httpClient.get("https://auth.alore.io:9090/user/getUserImage",customHeader )
}

removeCampaign(campaignId: any) {
  this.callForRemovethecampaign.next(campaignId);



}


UpdateCampaign(campaignDetails:any) {
  this.callForUpdatethecampaign.next(campaignDetails);
  
}

callCampaignData(status:any) {
  this.callForgetData.next(status);
}
}
