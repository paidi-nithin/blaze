import { Component, Inject, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { CampaignService } from 'src/app/service/campaign-service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { addNewCampaign } from 'src/app/store/actions/data.actions';

@Component({
  selector: 'app-create-campaign',
  templateUrl: './create-campaign.component.html',
  styleUrls: ['./create-campaign.component.scss']
})
export class CreateCampaignComponent implements OnInit {
    @ViewChild('emojiMenuTrigger') emojiMenuTrigger: MatMenuTrigger|any;
  campaignForm: FormGroup | any;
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
  emojiRandomizer: string[] = [
    '1F600', '1F603', '1F604', '1F601', '1F605', '1F929',
    '1F60D', '1F618', '1F619', '1F92B', '1F636', '1F612',
    '1F614', '1F924', '1F915', '1F922', '1F976', '1F973',
    '1F97A', '1F630', '1F613', '1F971', '1F62B', '1F927', '1F634'
  ];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<CreateCampaignComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastNotification: ToastNotificationService,
    private campaignService: CampaignService,
    private store:Store,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.initForm();
    console

    // Get existing campaign names for validation if provided
    this.dataExist = this.data?.campaignList || [];

    // Set up validation for duplicate campaign names
    const campaignNameControl = this.campaignForm.get('campaign_name');
    campaignNameControl?.valueChanges.subscribe((value: any) => {
      if (this.dataExist.includes(value)) {
        campaignNameControl?.setErrors({ sameValue: true });
      }
    });

    // Handle rename mode if applicable
    if (this.data?.rename) {
      this.campaignData = this.data.campaignData;
      const formValue = {
        campaign_name: this.data.campaignData.campaignName,
        campaign_icon_unicode: this.data.campaignData.emoji,
        type: this.data.campaignData.type || 'Work Campaign Base'
      };
      this.campaignForm.patchValue(formValue);
      this.color = this.data.campaignData.color || this.colorSelections[0];
    }
  }

  initForm(): void {
    // Get random emoji from the list
    const randomEmoji = this.emojiRandomizer[Math.floor(Math.random() * this.emojiRandomizer.length)];

    // Set random color
    this.color = this.colorSelections[Math.floor(Math.random() * this.colorSelections.length)];
    const currentPath = this.router.url;
    const defaultType = currentPath.includes('my-campaign-base') ? 
      'My Campaign Base' : 'Work Campaign Base';
    this.campaignForm = this.fb.group({
      campaign_name: [
        null,
        [Validators.required, Validators.pattern('^[a-zA-Z0-9_ -]*$')]
      ],
      type: [defaultType, Validators.required],
      campaign_icon_unicode: [randomEmoji, Validators.required],
      dailyIncFactor: ['']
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

  createCampaign(): void {

    this.loader = true;
    this.submitCampaign();

  }

  updateCampaign(): void {
    const payload = {
      ...this.campaignData,
      emoji: this.campaignForm.get('campaign_icon_unicode')?.value,
      campaignName: this.campaignForm.get('campaign_name')?.value,
      color: this.color
    };

    this.campaignService.updateCampaign(payload).subscribe(
      (resp) => {
        if (resp.responseCode === 200) {
          this.loader = false;
          this.dialogRef.close(resp);
        } else {
          this.loader = false;
        }
      }
    );
  }

  submitCampaign(): void {
    let type: number = 0;
    // Define the source based on the campaign type
    let source = this.campaignForm.value.type === 'My Campaign Base' ? 
      'myCampaignbasedata' : 'workCampaignbasedata';
     let redirectionpath = this.campaignForm.value.type === 'My Campaign Base' ?'my-campaign-base':'work-campaign-base'
      
    if (this.campaignForm.value.type === 'My Campaign Base') {
      type = 1;
    }
  
    const payload = {
      color: this.color,
      ...this.campaignForm.value
    };
  
    this.campaignService.createCampaign(payload, type).subscribe(
      (resp: any) => {
        if (resp.responseCodeJson.code === 200) {
          this.loader = false;
          // Dispatch the action with the correct source and campaign details
         
         
          this.store.dispatch(addNewCampaign({ source, campaignDetails:  { ...resp.object,id:resp.object.campaignId }}));
          this.dialogRef.close(resp);
          this.router.navigate([`${redirectionpath}/campaign-details/${resp.object.campaignId}`]);

        } else if (resp.responseCode === 409) {
          const campaignName = this.campaignForm.get('campaign_name');
          campaignName?.setErrors({ sameValue: true });
          this.loader = false;
        } else {
          this.loader = false;
        }
      },
      (error) => {
        this.loader = false;
      }
    );
  }
  
}
