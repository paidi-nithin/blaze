import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, EventEmitter, Inject, Input, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ChangeContext, Options, PointerType } from 'ng5-slider';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { CampaignService } from 'src/app/service/campaign-service';
import { CommunicationService } from 'src/app/service/communication.service';
import { LayoutService } from 'src/app/service/layout.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';

@Component({
  selector: 'app-campaign-settings',
  templateUrl: './campaign-settings.component.html',
  styleUrls: ['./campaign-settings.component.scss']
})
export class CampaignSettingsComponent {
   @Input() campaignId!: string;
   @Input() campaignDetails?: any;
   @Input() integrationData: any;

   @Input() campaignStatus?: string;
   @ViewChild('froalaEditorContainer') froalaEditorContainer!: ElementRef;
   @Output() reintegrate = new EventEmitter<void>();
   WeeklyFormControl: FormGroup|any;
   sliderControl: FormControl|any;
   weekdaysFlag:any = false
   activeSlider: 'value' | 'highValue' | null = null;
   value: number = 1;
   highValue: any = 1;
   sliderOptions: Options = {
     floor: 1,
     ceil: 300,
   
   };
   rangeChanged:any=false;
   rangesNotchanged:boolean = true
   wampuSettingsObject:any;
 
 
 
 
 
 
 
   // range slider values end
 
   dayList: string[] = [
     'sunday',
     'monday',
     'tuesday',
     'wednesday',
     'thursday',
     'friday',
     'saturday',
   ];
   
   maximumwarmpumials = 456
   campaingdetilasLoader: any = true
   // loader variable
   tickMarks: any[] = [
     { value: '0%', isActive: false },
     { value: '25%', isActive: false },
     { value: '50%', isActive: false },
     { value: '75%', isActive: false },
     { value: '100%', isActive: false }
   ];
   ReplyRateMarks: any[] = [
     { value: '0%', isActive: false },
     { value: '25%', isActive: false },
     { value: '50%', isActive: false },
     { value: '75%', isActive: false },
     { value: '100%', isActive: false }
   ];
   spamProtection: any[] = [
     { value: '0%', isActive: false },
     { value: '25%', isActive: false },
     { value: '50%', isActive: false },
     { value: '75%', isActive: false },
     { value: '100%', isActive: false }
   ];
   MarkImportant: any[] = [
     { value: '0%', isActive: false },
     { value: '25%', isActive: false },
     { value: '50%', isActive: false },
     { value: '75%', isActive: false },
     { value: '100%', isActive: false }
   ];
   StarredMarks: any[] = [
     { value: '0%', isActive: false },
     { value: '25%', isActive: false },
     { value: '50%', isActive: false },
     { value: '75%', isActive: false },
     { value: '100%', isActive: false }
   ];
   RangeMarks: any[] = []
 
   updateLoader: boolean = false;
   submitButton: boolean = false;
   reportWeeklyLoader: boolean = true;
   reportDailyLoader: boolean = true;
   openRateMailCOunt: any = 0
   MarkImportantMailCOunt: any = 0;
   starredMailCount:any = 0
   spamProtectionMailCOunt: any = 0;
   ReplyRateMailCOunt: any = 0;
   minimumValue: any = 0
   maximumValue: any = 300
   openRateMailCOuntloader: any = false;
   MarkImportantMailloader: any = false;
   spamProtectionMailoader: any = false;
   ReplyRateMailCOuntloader: any = false;
   starredMailCountLoader:any = false;
   Warmupsettingloader:any=true
   // formcontrol
   campaignData: any;
   controlWarmupSetting = this.fb.group({
     dailyIncFactor: [null, Validators.required],
     // maxMailToBeSend: [null, Validators.required],
     signature: [null, Validators.required],
     label: [null, Validators.required],
   });
   integrationloader: any = false;
 
   // data variable
   dailyReportData!: any;
   weeklyReportData!: any;
   emailIntegrationData!: any;

   dailyReportUsers!: any;
   weeklyReportUsers!: any;
   weeklyAndDailyDataLoader: boolean = true;
 
   // froala config variable
   docEditor!: any;
   options: Object = {
     key: 'AVB8B-21B2A1F3E1F2F1ua2BD1IMNBUMRWAd1AYMSTRBUZYA-9H3E2J2C4C6C3C1B5B1C1==',
     events: {
       contentChanged: () => {
         const nativeElement = this.froalaEditorContainer.nativeElement;
         nativeElement.scrollTop = nativeElement.scrollHeight;
       },
     },
   };
   dailyReportSetting: boolean = false;
   updateReportSetting: boolean = false;
 
   strictlyNecessaryFormControl = this.fb.group({
     toggle: [true],
   });
   updatesFormControl = this.fb.group({
     toggle: [this.updateReportSetting],
   });
   dailyReportFormControl = this.fb.group({
     toggle: [this.dailyReportSetting],
   });
   WeekDaysFormControl = this.fb.group({
     toggle: [this.weekdaysFlag],
   });
 
 
 
  
   isNewNotification: boolean = false;
   notificationId: string = '';
   dailyIncFactorStatus: boolean = false;
   maxMailToBeSendStatus: boolean = false;
   labelStatus: boolean = false;
   planDailyLimit: any;
   planMaxLimit: any;
   dailyLimit: boolean = false;
   maxLimit: boolean = false;
   constructor(
     private campaignService: CampaignService,
     private layoutService: LayoutService,
     private fb: FormBuilder,
     private dialog: MatDialog,
     private notificationService: ToastNotificationService,
    //  private readonly _shepherdService: ShepherdService,
     private communicationService: CommunicationService,
     @Inject(DOCUMENT) private document: Document
   ) { }
 
   ngOnInit(): void {
    this.emailIntegrationData = this.integrationData
    console.log(this.emailIntegrationData)
     
     this.getCampaignDetail();
     this.getDailyReport();
     
    
     this.formEmailNotifHandler();
     this.getNotificationSettings();
     this.formHandler();
     this.getPlanDailyAndMaximumSendingLimit();
 
    
   }
 
  
 
   
 
   formHandler() {
     this.controlWarmupSetting
       .get('dailyIncFactor')
       ?.statusChanges.subscribe((res: any) => {
         this.dailyIncFactorStatus = res === 'INVALID';
       });
     
     this.controlWarmupSetting
       .get('label')
       ?.statusChanges.subscribe((res: any) => {
         this.labelStatus = res === 'INVALID';
       });
   }
 
   addOrUpdateNotificationSettings(data: any) {
     if (this.isNewNotification) {
       this.campaignService.addNotificationSettings(data).subscribe((res) => {
         this.notificationService.addNotification(
           'Email notification added successfully.',
           'info',
           NotificationEnum.INFO
         );
       }); 
     } else {
       this.campaignService
         .updateNotificationSettings(data, this.notificationId)
         .subscribe((resp:any) => {
           this.notificationService.addNotification(
             'Email notification updated successfully.',
             'info',
             NotificationEnum.INFO
           );
         });
     }
   }
 
   formEmailNotifHandler() {
     this.strictlyNecessaryFormControl.valueChanges.subscribe((res) => {
 
     });
     this.updatesFormControl.valueChanges.subscribe((res:any) => {
       const payload = {
         updates: +res.toggle,
         dailyReports: +this.dailyReportSetting,
       };
       this.addOrUpdateNotificationSettings(payload);
     });
     
     this.dailyReportFormControl.valueChanges.subscribe((res:any) => {
       const payload = {
         updates: +this.updateReportSetting,
         dailyReports: +res.toggle,
       };
       this.addOrUpdateNotificationSettings(payload);
     });
     this.WeekDaysFormControl.valueChanges.subscribe((res) => {
       this.weekdaysFlag = res.toggle
       this.addSetttings('weekly')
       
     });
 
     
   }
 
   getDailyUserSettingReport() {
     this.campaignService
       .getReportSetting('getCampaignAllReportSetting',this.campaignId)
       .subscribe((res) => {
         if (res.responseCodeJson.code === 200) {
           this.dailyReportUsers = res.list.filter((item: any) => {
             return item.recipients !== '[]';
           });
         }
       });
   }
 
   getWeeklyUserSettingReport() {
     this.campaignService
       .getReportSetting('getCampaignWeeklyReportSetting',this.campaignId)
       .subscribe((res) => {
         if (res.responseCodeJson.code === 200) {
           this.weeklyReportUsers = res.object.filter((item: any) => {
             return item.recipients !== '[]';
           });
         }
       });
   }
 
  
   
 
   getLeftPosition(value: any, index?: any): string {
     const sliderWidth = 112; // Assuming 100% width for the slider container
     const firstTickPx = 9; // Position for the first tick mark in pixels
     const totalPx = 300; // Total value range of the slider
 
     if (index === 0) {
       return `${firstTickPx}px`;
     }
     else if (index == 4) {
       return '100%'
 
     }
     else if (index == 3) {
       return '74.5%'
     }
     else if (index == 2) {
       return '50%'
     }
     else if (index == 1) {
       return '26%'
 
     }
 
 
     else {
       const remainingPx = sliderWidth - firstTickPx;
       const proportion = parseInt(value.replace('%', '')) / totalPx;
       return `calc(${firstTickPx}px + ${proportion * remainingPx}%)`;
     }
   }
 
 
   getclassName(value: any, index: any, source: any, activestatus: any) {
     if (this.openRateMailCOunt == 0 && index == 0 && source == 'openrate') {
       return 'zero-dot'
     }
     if (activestatus ) {
       return 'active-slider-dot'
     }
     return 'slider-dot'
   }
 
 
   initializeFroala(event: any) {
     event.initialize();
     this.docEditor = event.getEditor();
   }
 
   getCampaignDetail() {
     this.campaingdetilasLoader = true
     this.campaignService.getAllCampaignDetail(this.campaignId).subscribe((resp) => {
       
       this.campaingdetilasLoader = false;
      //  const onboardingStatus = JSON.parse(localStorage.getItem('usrCompObj') || '{}').onboarding;
      //  const activetab  =  localStorage.getItem('campaignTab') || ''
 
      //  if(onboardingStatus != 1 && activetab == 'setting'){
      //    setTimeout(() => {
      //      this.extractsteps(this.communicationService.campaignSettingSteps)
      //    }, 100);
      //  }
 
       if (resp.detail.responseCodeJson.code === 200) {
         const formValue = {
           dailyIncFactor: resp.detail.object.dailyIncFactor,
           maxMailToBeSend: resp.detail.object.maxMail,
           signature:
             resp.signature?.responseCodeJson?.code === 200
               ? resp.signature.object
               : '',
           label:
             resp.label?.responseCodeJson?.code === 200 ? resp.label.object : '',
         };
         this.campaignData = resp.detail.object;
         if(resp.detail.object.maxMail){
           this.maximumwarmpumials = resp.detail.object.maxMail
           
 
         } 
         
         
         this.controlWarmupSetting.patchValue(formValue);
         this.controlWarmupSetting.valueChanges.subscribe((value) => {
           this.submitButton = true;
         });
       }
     });
   }
 
   updateReport(value: any, type: string) {
     const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '');
     let payload: any = {
       campaignId: this.campaignId,
       companyId: usrCompObj.companyId,
       userId: usrCompObj.userId,
       reportSettingId:
         type === 'daily'
           ? this.dailyReportData.reportSettingId?.toString()
           : this.weeklyReportData.reportSettingId?.toString(),
       days: [],
       recipients: value.userList.length >= 1 ? value.userList : [],
       preferredTime: this.convertTime(value.timezone),
       statusFlag: value.statusFlag || 1,
     };
 
     Object.keys(value.day).forEach((key: any) => {
       if (value.day[key]) {
         payload.days.push(key);
       }
     });
 
     this.campaignService.updateCampaignReport(payload).subscribe((resp) => {
       if (resp.responseCodeJson.code === 200) {
         this.notificationService.addNotification(
           'Oops! we did it again. Report updated successfully.',
           'info',
           NotificationEnum.INFO
         );
       }
     });
   }
 
   getDailyReport() {
     this.weeklyAndDailyDataLoader = true
     this.campaignService.getAllReportSetting(this.campaignId).subscribe((resp) => {
       if (
         resp.daily.responseCodeJson.code === 200 &&
         resp.weekly.responseCodeJson.code === 200
       ) {
         this.weeklyAndDailyDataLoader = false
         this.weeklyReportUsers = resp.weekly.object.filter((item: any) => {
           return item.recipients !== '[]';
         });
         this.dailyReportUsers = resp.daily.list.filter((item: any) => {
           return item.recipients !== '[]';
         });
         if (resp.daily.list.length >= 1) {
           this.dailyReportData = resp.daily.list[0];
           this.reportDailyLoader = false;
         } else {
           this.createReport('addCampaignReportSetting');
         }
         if (resp.weekly.object.length >= 1) {
           this.weeklyReportData = resp.weekly.object[0];
           this.reportWeeklyLoader = false;
         } else {
           this.createReport('addWeeklyReportSetting');
         }
       }
     });
   }
 
   normalizeStr(name: string) {
     return name.replace('[', '').replace(']', '');
   }
 
   createReport(endpoint: string) {
     const usrCompObj = JSON.parse(localStorage.getItem('usrCompObj') || '');
     const payload: any = {
       campaignId: this.campaignId,
       companyId: usrCompObj.companyid,
       userId: usrCompObj.userid,
       days: ['sunday'],
       recipients: [],
       preferredTime: '16:00:00',
     };
     this.campaignService.createReport(payload, endpoint).subscribe((resp) => {
       this.getDailyReport();
     });
   }
 
   updateCampaign() {
     this.updateLoader = true;
     const payload = {
       campaignId: this.campaignData.campaignId,
       campaignStatus: this.campaignData.status,
       ...this.controlWarmupSetting.value,
     };
     this.updateLabel();
     this.updateSignature();
     this.campaignService.updateCampaignStatus(payload).subscribe((resp) => {
       this.updateLoader = false;
       if (resp.code === 200) {
         this.submitButton = false;
         this.addSetttings()
         this.getCampaignDetail()
         this.notificationService.addNotification(
           'Yayy! we did it again. Campaign updated successfully.',
           'success',
           NotificationEnum.SUCCESS
         );
       } else {
         this.notificationService.addNotification(
           resp.message,
           'danger',
           NotificationEnum.DANGER
         );
       }
     });
   }
 
   updateLabel() {
     const labelControl = this.controlWarmupSetting.controls['label'];
     this.campaignService.updateLabel(labelControl.value,this.campaignId).subscribe((resp) => {
       // no action
     });
   }
 
   updateSignature() {
     const signatureControl = this.controlWarmupSetting.controls['signature'];
     this.campaignService
       .updateSignature(signatureControl.value,this.campaignId)
       .subscribe((resp) => {
         // no action
       });
   }
 
   goToLink() {
     window.open('setting/guide', '_blank');
   }
 
   goToGoogleGuide() {
     window.open(
       'https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes',
       '_blank'
     );
   }
 
   convertTime(time: string) {
     const hour = time.substring(0, 2);
     const minute = time.substring(2, 4);
     return `${hour}:${minute}:00`;
   }
 
   onReintegrate() {
     this.removeIntegrationDialog();
   }
 
   addRecipientsDaily() {
    //  const dialog = this.dialog.open(InputEmailComponent, {
    //    backdropClass: 'backdrop-background',
    //    data: this.dailyReportUsers
    //  });
    //  dialog.afterClosed().subscribe((result) => {
    //    this.getDailyUserSettingReport();
    //  });
   }
 
   addRecipientsWeekly() {
    //  const dialog = this.dialog.open(InputElementWeeklyComponent, {
    //    backdropClass: 'backdrop-background',
    //    data: this.weeklyReportUsers
    //  });
    //  dialog.afterClosed().subscribe((result) => {
    //    this.getWeeklyUserSettingReport();
    //  });
   }
 
   removeUserSetting(reportSettingId: string, isDaily = true) {
     this.campaignService.removeUserSetting(reportSettingId).subscribe((res) => {
       if (isDaily) {
         this.getDailyUserSettingReport();
         this.notificationService.addNotification(
           'User successfully removed for daily report!',
           'danger',
           NotificationEnum.DANGER
         );
       } else {
         this.getWeeklyUserSettingReport();
         this.notificationService.addNotification(
           'User successfully removed for weekly report!',
           'danger',
           NotificationEnum.DANGER
         );
       }
     });
   }
 
   getNotificationSettings() {
     this.campaignService.getNotificationSettings().subscribe((res) => {
       if (
         res.responseCodeJson.message ===
         'No settings found, please add settings'
       ) {
         this.isNewNotification = true;
       } else {
         this.notificationId = res.object.notificationId;
         this.updateReportSetting = res.object.updates;
         this.dailyReportSetting = res.object.dailyReports;
       }
     });
   }
 
   removeIntegrationDialog() {
     const dialog = this.layoutService.openAlertDialog(
       '',
       'Unlinking your Email account will ultimately stop all campaigns using that account. Are you sure ?',
       true,
       'number_Mail_Icon',
       'Unlink Email Account'
     );
     dialog.afterClosed().subscribe((data) => {
       if (data) {
         this.removeIntegration();
       }
     });
   }
 
   removeIntegration() {
     this.integrationloader = true;
     const campaignId = this.campaignId;
     this.campaignService
       .removeEmailIntegration(campaignId)
       .subscribe((resp) => {
         this.integrationloader = false;
         if (resp.code === 200) {
          //  this.layoutService.emailIntegrationStatus.next(false);
           this.emailIntegrationData = {
             UserEmail: '',
             provider: '',
           };
           this.reintegrate.emit();
         }
         this.notificationService.addNotification(
           'As your like it - Removed email integration',
           'warning',
           NotificationEnum.WARNING
         );
       });
   }
 
   getPlanDailyAndMaximumSendingLimit() {
     this.Warmupsettingloader = true;
     this.campaignService.getPlanDailyAndMaximumSendingLimit().subscribe((res: any) => {
       this.planDailyLimit = res.object.planDailyLimit;
       this.planMaxLimit = res.object.planMaxLimit;
      //  this.sliderOptions.ceil = this.planMaxLimit
       this.Warmupsettingloader = false
       this.RangeMarks = this.generateTickMarks()
       this.retriveSettingsData();
     })
     // this.checkForDailyLimit();
     setTimeout(() => {
       this.checkForDailyAndMaxLimit();
       const sliderBars = document.getElementsByClassName('ng5-slider-span ng5-slider-bar');
       for (let i = 0; i < sliderBars.length; i++) {
         const element = sliderBars[i] as HTMLElement;
         element.style.backgroundColor = '#18181826';
       }
     }, 500)
   }
 
 
   checkForDailyAndMaxLimit() {
     //for dailyIncFactor
     this.controlWarmupSetting
       .get('dailyIncFactor')
       ?.valueChanges.subscribe((res: any) => {
         if (res > this.planDailyLimit) {
           this.dailyLimit = true;
         }
         else {
           this.dailyLimit = false;
         }
       });
     //for dailyIncFactor end
     //for maxMailToBeSend 
     this.controlWarmupSetting.get('maxMailToBeSend')?.valueChanges.subscribe((res: any) => {
       if (res > this.planMaxLimit) {
         this.maxLimit = true;
       }
       else {
         this.maxLimit = false;
       }
     })
     //for maxMailToBeSend end
 
     
   }
 
   upgradePlan() {
     const billingLink: string = 'https://auth.alore.io/billing'
     this.document.location.href = billingLink
   }
 
 
   generateTickMarks(): { value: number; isActive: boolean }[] {
     const min = 0;
     const max = this.planMaxLimit;
     const numTicks = 4; // Total number of tick marks including min and max
   
     // Calculate the spacing between tick marks
     const tickSpacing = (max - min) / (numTicks - 1);
   
     return Array.from({ length: numTicks }, (_, i) => {
       const value = Math.round(min + (i * tickSpacing));
       const isActive = false // Only activate min and max
   
       return { value, isActive };
     });
   }
 
 
   retriveSettingsData(){
     const campaignId = this.campaignId
     this.campaignService.retrivesettingsData(campaignId).subscribe((resp:any) =>{
       if(resp.responseCodeJson.code =200){
         this.wampuSettingsObject = resp.object
         this.openRateMailCOunt = resp.object.openRate
         this.spamProtectionMailCOunt = resp.object.spamRate
         this.MarkImportantMailCOunt = resp.object.importantRate
         this.ReplyRateMailCOunt = resp.object.replyRate
         this.starredMailCount = resp.object.starredRate
         this.weekdaysFlag = resp.object.weekdaysFlag
         this.value = resp.object.maxRangeFrom
         this.highValue = resp.object.maxRangeTo
         this.CheckTickProperties(this.openRateMailCOunt , this.tickMarks)
         this.CheckTickProperties(this.ReplyRateMailCOunt,this.ReplyRateMarks)
         this.CheckTickProperties(this.spamProtectionMailCOunt,this.spamProtection)
         this.CheckTickProperties(this.MarkImportantMailCOunt,this.MarkImportant)
         this.CheckTickProperties(this.starredMailCount,this.StarredMarks)
         const sliderBars = document.getElementsByClassName('ng5-slider-span ng5-slider-bar');
         for (let i = 0; i < sliderBars.length; i++) {
           const element = sliderBars[i] as HTMLElement;
           element.style.backgroundColor = '#18181826';
         }
         for (let eachSpot of this.RangeMarks){
           if(eachSpot.value >= this.value && eachSpot.value <= this.highValue){
             
             eachSpot.isActive = true
           } else{
             eachSpot.isActive = false
           }
         }
 
       }
     })
 
   }
   addSetttings(source?:any){
     
     const campaignId = this.campaignId
     const payload  = {
       campaignId: campaignId,
       integratedEmail: this.emailIntegrationData.UserEmail,
       weekdaysFlag: this.weekdaysFlag || false,
       openRate: this.openRateMailCOunt,
       spamRate: this.spamProtectionMailCOunt,
       importantRate: this.MarkImportantMailCOunt,
       replyRate: this.ReplyRateMailCOunt,
       maxRangeFrom: this.value,
       maxRangeTo: this.highValue,
       starredRate: this.starredMailCount
     }
 
     this.campaignService.addCampaignData(payload).subscribe((resp:any) =>{
       if(resp.code ==200){
         this.submitButton = false
         switch (source) {
           case 'openrate':
             this.openRateMailCOuntloader = false;
             
             break;
           case 'replyrate':
             this.ReplyRateMailCOuntloader = false;
             break;
           case 'spamProtection':
             this.spamProtectionMailoader = false;
             break;
           case 'markImportant':
             this.MarkImportantMailloader = false;
             break;
           case 'Starred':
             this.starredMailCountLoader = false;
             break;
         }
         if(source){
           this.notificationService.addNotification(
             `${source} updated successfully`,
             'success',
             NotificationEnum.SUCCESS
           );
 
         }
         
       }
 
     })
 
 
 
 
 
 
 
     
 
   }
 
 
 
 
   setrange(range: any, source: any, index?: any) {
    
     switch (source) {
       case 'openrate':
         this.addCheckingClass(this.tickMarks,index)
         this.openRateMailCOunt = parseInt(range.replace('%', ''))
         this.updateRate(source,'',range)
 
         break;
       case 'replyrate':
         this.addCheckingClass(this.ReplyRateMarks,index)
         this.ReplyRateMailCOunt = parseInt(range.replace('%', ''));
         this.updateRate(source,'',range)
         break;
         
       case 'spamProtection':
         this.addCheckingClass(this.spamProtection,index)
         this.spamProtectionMailCOunt = parseInt(range.replace('%', ''))
         this.updateRate(source,'',range)
         
         break;
       case 'markImportant':
         this.addCheckingClass(this.MarkImportant,index)
         this.MarkImportantMailCOunt = parseInt(range.replace('%', ''))
         this.updateRate(source,'',range)
         break;
         case 'Starred':
           this.addCheckingClass(this.StarredMarks,index)
           this.starredMailCount = parseInt(range.replace('%', ''))
           this.updateRate(source,'',range)
           break;
     }
   }
 
   addCheckingClass(list: any[], index: any) {
     list.forEach((item, i) => {
       list[i].isActive = i <= index;
     });
   }
 
   onSliderChange(event: any, source: any): void {
     switch (source) {
       case 'openrate':
 
         this.openRateMailCOunt = event.value;
         this.CheckTickProperties(event.value , this.tickMarks)
         break;
       case 'replyrate':
         this.ReplyRateMailCOunt = event.value
         this.CheckTickProperties(event.value,this.ReplyRateMarks)
         break;
       case 'spamProtection':
         this.CheckTickProperties(event.value,this.spamProtection)
         this.spamProtectionMailCOunt = event.value
         break;
       case 'markImportant':
         this.CheckTickProperties(event.value,this.MarkImportant)
         this.MarkImportantMailCOunt = event.value
         break;
       case 'Starred':
         this.CheckTickProperties(event.value,this.StarredMarks);
         this.starredMailCount = event.value
     }
   }
 
 
   updateRate( source: any,event: any,range?:any){
     switch (source) {
       case 'openrate':
         // this.openRateMailCOuntloader = true
         this.addSetttings(source)
 
         break;
       case 'replyrate':
         // this.ReplyRateMailCOuntloader = true;
         this.addSetttings(source)
         
         break;
       case 'spamProtection':
         // this.spamProtectionMailoader = true;
         this.addSetttings(source)
        
         break;
       case 'markImportant':
         // this.MarkImportantMailloader = true;
         this.addSetttings(source)
         
         break;
       case 'Starred':
         // this.starredMailCountLoader = true;
         this.addSetttings(source)
         
         break;
     }
 
   }
 
   CheckTickProperties(count:any,list:any) {
     for (let eachtick of list) {
       if (count < parseInt(eachtick.value.replace('%', ''))) {
         eachtick.isActive = false
 
       } else {
         eachtick.isActive = true
       }
     }
   }
 
   onUserChangeStart(changeContext: ChangeContext): void {
     switch (changeContext.pointerType) {
       case 0:
         this.activeSlider = 'value';
         break;
       case 1:
         this.activeSlider = 'highValue';
         break;
       default:
         this.activeSlider = 'value';
         break;
     }
     this.rangesNotchanged = false
     this.value = changeContext.value
     this.highValue = changeContext.highValue
     this.submitButton = true
 
     
   }
 
   onUserChangeEnd(changeContext: ChangeContext): void {
     switch (changeContext.pointerType) {
       case 0:
         this.activeSlider = 'value';
         break;
       case 1:
         this.activeSlider = 'highValue';
         break;
       default:
         this.activeSlider = 'value';
         break;
     }
     this.value = changeContext.value
     this.highValue = changeContext.highValue
     this.rangesNotchanged = false
     this.submitButton = true
 
     
   }
 
   
 
   onUserChange(event: any) {
     // Check if the event object has properties for both values
     this.rangesNotchanged = false
     this.rangeChanged = true;
     
     if (event.hasOwnProperty('value') && event.hasOwnProperty('highValue')) {
       
       for (let eachSpot of this.RangeMarks){
         if(eachSpot.value >= event.value && eachSpot.value <= event.highValue){
           
           eachSpot.isActive = true
         } else{
           eachSpot.isActive = false
         }
       }
     } 
     switch (event.pointerType) {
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
   formatLabel(value: number) {
     return value + '%';
   }
 
   getRangeClassName(value: number, index: any, status: any) {
     // if (this.value >= value  && this.value <= this.highValue && status) {
       if(status){
       return 'active-slider-dot';
       }
     // }
     return 'slider-label'
   }
 
   SetrangeForRangeSlider(value:any,index:any){
     switch (this.activeSlider){
       case 'highValue':
         this.highValue = value;
         break;
       case 'value':
         this.value = value;
         break;
       default:
         
         break;
     }
 
   }
 
   getLeftForRangeBarPosition(value: number, index?: any): string {
     const sliderWidth = 112; // Assuming 100% width for the slider container
     const firstTickPx = 9; // Position for the first tick mark in pixels
     const totalPx = 300; // Total value range of the slider
 
     if (index === 0) {
       return `7px`;
     }
     else if (index == 3) {
       return '99%'
 
     }
     else if (index == 2) {
       return '66.5%'
     }
     else if (index == 1) {
       return '34.5%'
     }
 
 
     else {
       const remainingPx = sliderWidth - firstTickPx;
       const proportion = value / totalPx;
       return `calc(${firstTickPx}px + ${proportion * remainingPx}%)`;
     }
   }
   
 
   disablebutton(){
    const result = !this.controlWarmupSetting.valid || !this.submitButton || this.dailyLimit
     
    return result
   }
 
 
     // gude tips on functional buttons
    //  extractsteps(stepslist: any) {
    //    // Modify the steps to attach to the correct elements
    //    const modifiedSteps = stepslist.map((step: any) => {
    //      const elementId = this.getElementIdForStep(step.id); // Custom method to determine the element ID
    //      const element = document.getElementById(elementId);
    //      // console.log(element)
   
    //      if (element) {
    //        step.attachTo.element = element;
    //      }
   
    //      return step;
    //    });
   
    //    this._shepherdService.defaultStepOptions = this.communicationService.defaultStepOptions;
    //    this._shepherdService.modal = true;
    //    // console.log(modifiedSteps)
    //    this._shepherdService.addSteps(modifiedSteps);
    //    this.startTour()
    //  }
   
    //  getElementIdForStep(stepId: string): string {
    //    // Map your step IDs to the corresponding element IDs
   
    //    return stepId
    //  }
   
    //  startTour() {
    //    this._shepherdService.start();
    //  }
 

}
