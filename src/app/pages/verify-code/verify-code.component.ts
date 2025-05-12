import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CampaignService } from 'src/app/service/campaign-service';

@Component({
  selector: 'app-verify-code',
  templateUrl: './verify-code.component.html',
  styleUrls: ['./verify-code.component.scss']
})
export class VerifyCodeComponent implements OnInit{

  campaignId:any='';
  message: string = '';

  constructor(
    private route : ActivatedRoute,
    private campaignService: CampaignService,
  ){}

  ngOnInit(): void {

    if (window.opener) {
      
      const parentUrl = window.opener.location.href;
      const parts = parentUrl.split('/');
      const campaignId = parts[parts.length - 1];  // Get the last part of the URL
     this.campaignId = campaignId;
    }
    const accountId : string = this.route.snapshot.queryParamMap.get('account') || '';
    if (accountId) {
      this.verifyEmail(accountId);
    }
    
  }

  verifyEmail(accountId: string) {
    this.campaignService.verifyAccount(accountId, this.campaignId).subscribe(
      (resp: any) => {
        console.log(resp);
        console.log('this.campID', this.campaignId);
        this.message = 'Generating email...';
  
        let status = '';
        let message = '';
  
        if (resp.responseCodeJson.code === 200 && resp.responseCodeJson.message.toLowerCase() === 'success') {
          status = '1';
          message = 'Email integrated successfully';
        } else if (resp.responseCodeJson.code === 406) {
          status = '2';
          message = resp.responseCodeJson.message;
        } else if (resp.responseCodeJson.message === 'SameEmail already integrated') {
          status = '0';
          message = 'This email is already integrated. An email address can be part of just one warm-up campaign.';
        } else {
          status = '0';
          message = resp.responseCodeJson.message;
        }
        this.message = message;
        console.log({
            type: 'verification',
          status: status,
          message: message,
          campaignId: this.campaignId,
          EmailId:resp.object?.emailId ||''
        })
        window.opener.postMessage({
          type: 'verification',
          status: status,
          message: message,
          campaignId: this.campaignId,
          EmailId:resp.object?.emailId ||''
        }, '*');
  
        setTimeout(() => {
          window.close();
        }, 1000);
      },
      (error:any) => {
        setTimeout(() => {
          window.close();
        }, 1000);
      }
    );
  }



}
