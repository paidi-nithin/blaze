import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { CampaignService } from 'src/app/service/campaign-service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { addNewCampaign } from 'src/app/store/actions/data.actions';

@Component({
  selector: 'app-update-campaign',
  templateUrl: './update-campaign.component.html',
  styleUrls: ['./update-campaign.component.scss']
})
export class UpdateCampaignComponent implements OnInit {
  @ViewChild('emojiMenuTrigger') emojiMenuTrigger: MatMenuTrigger|any;
  campaignForm: FormGroup | any;
  detailsLoader:boolean = true;
    loader = false;
    showEmoji = false;
    showColorPicker = false;
    color: string = '';
    num: number = 0;
    dataExist: string[] = [];
    campaignData: any;
  
    // Color options for the color picker
    colorSelections: string[] = [
      '#EEEEEE', '#CCCCCC', '#ACACAC', '#666666', '#444444',
      '#83CC8B', '#61C76C', '#20C933', '#00B514', '#338A17',
      '#AFB5FF', '#8E96FF', '#6B76FF', '#3140FF', '#0013FF',
      '#FFB598', '#FF9E79', '#FF7844', '#FF4700', '#C53700',
      '#FF9FF2', '#FE67E9', '#F638DC', '#FF00DC', '#D600B8',
      '#FFE3AF', '#FFD68C', '#FFC55C', '#FDB22B', '#E89500',
      '#FFB3C8', '#FF8CAD', '#FF4E81', '#FF0049', '#DA0240',
      '#C2F5E9', '#72DDC3', '#20D9D2', '#7BC8C3', '#06A09B',
      '#D0F0FD', '#77D1F3', '#18BFFF', '#4083AC', '#0B76B7',
      '#CFDFFF', '#9CC7FF', '#2D7FF9', '#0067FF', '#0054D1'
    ];
  
    // Emoji options for random selection
    // emojiRandomizer: string[] = [
    //   '1F600', '1F603', '1F604', '1F601', '1F605', '1F929',
    //   '1F60D', '1F618', '1F619', '1F92B', '1F636', '1F612',
    //   '1F614', '1F924', '1F915', '1F922', '1F976', '1F973',
    //   '1F97A', '1F630', '1F613', '1F971', '1F62B', '1F927', '1F634'
    // ];
  
    constructor(
      private fb: FormBuilder,
      public dialogRef: MatDialogRef<UpdateCampaignComponent>,
      @Inject(MAT_DIALOG_DATA) public data: any,
      private toastNotification: ToastNotificationService,
      private campaignService: CampaignService,
      private store:Store,
      private router: Router,
    ) { }
  
    ngOnInit(): void {
      // Initialize the form with default values first to prevent undefined errors
      this.campaignForm = this.fb.group({
        campaign_name: ['', [Validators.required, Validators.pattern('^[a-zA-Z0-9_ -]*$')]],
        campaign_icon_unicode: ['', Validators.required],
        dailyIncFactor: [0]
      });
      
      // Then fetch campaign details
      this.getcampaignDialyInfactor();
    }
    

    getcampaignDialyInfactor() {

      this.campaignService.getCampaignDetail(this.data.campaignDetails.campaignId).subscribe((res: any) => {
        this.detailsLoader = false;
        if(res.responseCodeJson.code ==200){
          
          this.campaignData = res.object;
          this.initForm();
        }
        
      })
    }
  
    initForm(): void {
      // Get random emoji from the list
      const randomEmoji = this.data.campaignDetails.emoji
  
      // Set random color
      this.color = this.data.campaignDetails.color
      const campaignName = this.data.campaignDetails.campaignName;
      const dailyIncFactor = this.campaignData.dailyIncFactor;
      
      this.campaignForm = this.fb.group({
        campaign_name: [
          campaignName,
          [Validators.required, Validators.pattern('^[a-zA-Z0-9_ -]*$')]
        ],
       
        campaign_icon_unicode: [randomEmoji, Validators.required],
        dailyIncFactor: [dailyIncFactor]
      });
    }
  
    emojiHandler(): void {
      this.showEmoji = !this.showEmoji;
      this.showColorPicker = false;
    }
  
    onSelectEmoji(event: any): void {
      this.campaignForm.get('campaign_icon_unicode')?.setValue(
        event.emoji.unified
      );
      if (this.emojiMenuTrigger) {
        this.emojiMenuTrigger.closeMenu();
      }
      this.showEmoji = false;
    }

  
  
  
    updateCampaign(): void {
      this.loader = true;
      const payload = 
        {
          campaignId: this.data.campaignDetails.campaignId,
          userId: this.campaignData.userId,
          emoji: this.campaignForm.get('campaign_icon_unicode')?.value,
          color: this.color ,
          companyId: this.campaignData.companyId,
          campaignName: this.campaignForm.get('campaign_name')?.value,
          dailyIncFactor: this.campaignForm.get('dailyIncFactor')?.value,
         
        
      };
  
      this.campaignService.updateCampaign(payload).subscribe(
        (resp) => {
          if (resp.responseCodeJson.code === 200) {
            this.loader = false;
            this.dialogRef.close(payload);
          } else {
            this.loader = false;
          }
        }
      );
    }
  
    

}
