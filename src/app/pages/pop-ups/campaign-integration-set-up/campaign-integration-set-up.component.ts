import { ChangeContext, Options, PointerType } from '@angular-slider/ngx-slider';
import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { CampaignService } from 'src/app/service/campaign-service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';

@Component({
  selector: 'app-campaign-integration-set-up',
  templateUrl: './campaign-integration-set-up.component.html',
  styleUrls: ['./campaign-integration-set-up.component.scss']
})
export class CampaignIntegrationSetUpComponent implements OnInit {
  hideSlider: boolean = true;
  retriveSettingsDetails:any;
  detailsLoader:any =true ;
  planDailyLimit:any = 0;
  planMaxLimit:any=0
  // Slider values
  value: number = 100;
  highValue: any = 150;
  rangeoptions: Options = {
    floor: 1,
    ceil: 300,
    step: 1,
    showTicks: false,
    translate: (value: number): string => {
      return value.toString();
    }
  };
  activeSlider: 'value' | 'highValue' | null = null;
  
  // Email type list
  listOfEmailType: any = [];
  
  // Form group
  settingsForm = new FormGroup({
    dialyIncreaseInvolume: new FormControl(15, [Validators.required, Validators.min(1)]),
    typeofmail: new FormControl('', [Validators.required]),
  });
  
  loader: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<CampaignIntegrationSetUpComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private campaignService: CampaignService,
    private toastNotification: ToastNotificationService
  ) { }

  ngOnInit(): void {
    this.getEmailType();
    this.retriveSettings();
    this.getPlanDailyAndMaximumSendingLimit();
    console.log('Data from intergation',this.data)

    setTimeout(() => {
      this.hideSlider = false;
      
    }, 500);
    
    // If data is provided, initialize form with existing values
    if (this.data && this.data.campaignSettings) {
      const settings = this.data.campaignSettings;
      
      this.settingsForm.patchValue({
        dialyIncreaseInvolume: settings.dailyIncFactor || 15,
        typeofmail: settings.emailType || ''
      });
      
      this.value = settings.minValue || 0;
      this.highValue = settings.maxValue || 150;
    }

    this.settingsForm.get('dialyIncreaseInvolume')?.valueChanges.subscribe(value => {
      this.validateDailyLimit(value);
    });
  
  }

  // Add this method to validate daily limit
validateDailyLimit(value: any): void {
  const dailyLimitControl = this.settingsForm.get('dialyIncreaseInvolume');
  
  if (value > this.planDailyLimit) {
    dailyLimitControl?.setErrors({ 
      exceedsDailyLimit: true,
      message: `Value exceeds your plan's daily limit of ${this.planDailyLimit}`
    });
  } else {
    // Clear the specific error but keep other validation errors if any
    const currentErrors = dailyLimitControl?.errors;
    if (currentErrors) {
      delete currentErrors['exceedsDailyLimit'];
      
      // If no errors left, set to null
      const hasOtherErrors = Object.keys(currentErrors).length > 0;
      dailyLimitControl?.setErrors(hasOtherErrors ? currentErrors : null);
    }
  }
}

  getPlanDailyAndMaximumSendingLimit(){
    this.campaignService.getPlanDailyAndMaximumSendingLimit().subscribe((res:any)=>{
      this.detailsLoader = false;
      this.planDailyLimit = res.object.planDailyLimit;
      this.planMaxLimit = res.object.planMaxLimit;
     
      
    })
    // // this.checkForDailyLimit();
    // setTimeout(()=>{
    //   this.checkForDailyAndMaxLimit();
    // },500)
  }

  // checkForDailyAndMaxLimit(){
   
  //   //for maxMailToBeSend end
  // }


  retriveSettings(){
    this.campaignService.retrivesettingsData(this.data.campaignId).subscribe((resp: any) => {
      if (resp.responseCodeJson.code = 200) {
        console.log("warmpup data", resp.object)
        this.retriveSettingsDetails = resp.object
        this.value = resp.object.maxRangeFrom
        this.highValue = resp.object.maxRangeTo

       


      }
    })
  }



  updateSettings(){
    const payload = {
        campaignId: this.data.campaignId,
        integratedEmail: this.data.IntegratedEmail,
        weekdaysFlag: this.retriveSettingsDetails?.weekdaysFlag||false,
        openRate: this.retriveSettingsDetails?.openRate ||100,
        spamRate: this.retriveSettingsDetails?.spamRate ||100,
        importantRate: this.retriveSettingsDetails?.importantRate ||100,
        replyRate: this.retriveSettingsDetails?.replyRate ||100,
        maxRangeFrom: this.value,
        maxRangeTo: this.highValue,
        starredRate: this.retriveSettingsDetails?.starredRate||100
    }
    this.campaignService.addCampaignData(payload).subscribe((res:any) =>{
      this.dialogRef.close(true);
      this.loader = false;
      // localStorage.setItem('campaignTab','domain-health-check')
        this.toastNotification.addNotification(
          'Yoohoo! we did it again. Campaign successfully updated.',
         '',
          NotificationEnum.SUCCESS
        );
    })
  }

  submit() {
    if (!this.settingsForm.valid) {
      this.toastNotification.addNotification(
       
        "Please fill all required fields correctly",
        "",
        NotificationEnum.DANGER

      );
      return;
    }
    
    this.loader = true;
    
 

    const payload ={
      campaignId:this.data?.campaignId,
      userId: "string",
      companyId: "string",
      dailyIncFactor: this.settingsForm.value.dialyIncreaseInvolume,
      maxMailToBeSend:  this.highValue,
      campaignStatus: 0,
      promptSubTypeId: this.settingsForm.value.typeofmail
  }

  this.campaignService.updateCampaignStatus(payload).subscribe((res:any)=>{
    
    if (res.code ==200){
      this.updateSettings()
      
      
    }
  })


    // this.campaignService.
    
    console.log('Submitting warmup settings:', payload);
    
     
      this.toastNotification.addNotification(
        
        "Warmup settings updated successfully",
        '',
        NotificationEnum.SUCCESS
      );
     
  }

  // Slider event handlers
  onUserChange(changeContext: ChangeContext): void {
    // Update form values when slider changes
    this.value = changeContext.value;
    this.highValue = changeContext.highValue;
    
    // Determine which handle is being moved
    switch (changeContext.pointerType) {
      case PointerType.Min:
        this.activeSlider = 'value';
        break;
      case PointerType.Max:
        this.activeSlider = 'highValue';
        break;
      default:
        this.activeSlider = null;
        break;
    }
  }

  onUserChangeStart(changeContext: ChangeContext): void {
    // Determine which handle is being moved at the start
    switch (changeContext.pointerType) {
      case PointerType.Min:
        this.activeSlider = 'value';
        break;
      case PointerType.Max:
        this.activeSlider = 'highValue';
        break;
      default:
        this.activeSlider = null;
        break;
    }
    
    this.value = changeContext.value;
    this.highValue = changeContext.highValue;
  }

  onUserChangeEnd(changeContext: ChangeContext): void {
    // Final values after user finishes moving the slider
    this.value = changeContext.value;
    this.highValue = changeContext.highValue;
    console.log(`Slider range updated: ${this.value} - ${this.highValue}`);
  }

  getEmailType() {
    this.detailsLoader = true;
    this.campaignService.getEmailType().subscribe(
      (resp) => {
        if (resp.responseCodeJson.code === 200) {
          this.listOfEmailType = resp.list.map((data: any) => {
            return data;
          });
          
          // Set default value after list is loaded
          if (this.listOfEmailType.length > 0) {
            // If no value is already set, set the first item as default
            if (!this.settingsForm.get('typeofmail')?.value) {
              const defaultType = this.listOfEmailType[0].subTypeId;
              this.settingsForm.get('typeofmail')?.setValue(defaultType);
            }
          }
          
         
        } else {
          
          this.toastNotification.addNotification(
            "Error",
            "Failed to fetch email types",
            "error"
          );
        }
      },
      (error) => {
        this.toastNotification.addNotification(
          "Error",
          "Failed to fetch email types",
          "error"
        );
      }
    );
  }
}
