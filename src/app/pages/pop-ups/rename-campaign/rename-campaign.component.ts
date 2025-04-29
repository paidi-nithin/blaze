import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormControl, Validators, FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { CampaignService } from 'src/app/service/campaign-service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';

@Component({
  selector: 'app-rename-campaign',
  templateUrl: './rename-campaign.component.html',
  styleUrls: ['./rename-campaign.component.scss']
})
export class RenameCampaignComponent implements OnInit {

  @ViewChild('listnameInput') listnameInput!: ElementRef; // Reference to the input field


  loader:any = false;
  renameListForm = new FormGroup({
      listname: new FormControl('', [Validators.required])
    });
  
  
    constructor(
      private fb: FormBuilder,
      public dialogRef: MatDialogRef<RenameCampaignComponent>,
      @Inject(MAT_DIALOG_DATA) public data: any,
      private toastNotification: ToastNotificationService, 
      private campaignService: CampaignService,
    ){
  
    }


  ngOnInit(): void {
    console.log(this.data.campaignData.name);
    if(this.data){
      this.renameListForm.patchValue({
        listname: this.data.campaignData.name
      })
    }
   
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.listnameInput?.nativeElement) {
        this.listnameInput.nativeElement.focus();
        console.log("Focus applied to:", this.listnameInput.nativeElement);
      } else {
        console.warn("listnameInput is not available");
      }
    }, 500); // Increase delay to 500ms
  }
  



    rename(){

      console.log(this.renameListForm.value);
      this.loader = true;
      let payload = {
        campaignId: this.data.campaignData.name,
        userId: JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.userId,
        emoji: '',
        color: this.data.campaignData.color,
        companyId: JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.companyId,
        campaignName: this.renameListForm.value.listname,
        dailyIncFactor: this.data.campaignData.dailyIncFactor,
      }
      this.campaignService.updateCampaign(payload).subscribe((res:any)=>{
        this.loader = false;
        if(res.responseCodeJson.code ==200){
          this.toastNotification.addNotification(
                    "Renamed successfully",
                    "",
                    NotificationEnum.SUCCESS
                  );
                  this.dialogRef.close(res.object);
        }

    })
  }


}
