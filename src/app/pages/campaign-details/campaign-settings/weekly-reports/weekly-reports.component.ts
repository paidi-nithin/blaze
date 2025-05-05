import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DailyReportsComponent } from '../daily-reports/daily-reports.component';
import { CampaignService } from 'src/app/service/campaign-service';

@Component({
  selector: 'app-weekly-reports',
  templateUrl: './weekly-reports.component.html',
  styleUrls: ['./weekly-reports.component.scss']
})
export class WeeklyReportsComponent implements OnInit {

    loader: boolean = false;
    emailExist: string[] = []
    submitmail = new FormGroup({
      email: new FormControl('', [
        Validators.required,
        Validators.email,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')
      ])
    });
  
    constructor(
      public dialogRef: MatDialogRef<WeeklyReportsComponent>,
      private campaignservice: CampaignService,
      @Inject(MAT_DIALOG_DATA) public data: any
  
    ) { }
  
    ngOnInit(): void {
      // Extract existing emails from data
      console.log(this.data);
     
     
    }
  
    submit() {
      if (this.submitmail.valid) {
        const email:any = this.submitmail.value.email;
        const campaignId = this.data.campaignId;
        this.loader = true;
        this.campaignservice
        .addUserForDailyCampaign(campaignId ,email, false)
        .subscribe((res:any) => {
          this.dialogRef.close(true);
        });
      }
    }
  
    // Helper method to get form control errors
    getEmailErrorMessage() {
      const emailControl = this.submitmail.get('email');
      if (emailControl?.hasError('required')) {
        return 'Email is required';
      }
      if (emailControl?.hasError('email') || emailControl?.hasError('pattern')) {
        return 'Please enter a valid email address';
      }
      return '';
    }

}
