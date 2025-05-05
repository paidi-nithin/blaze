import { Component, Inject, OnInit } from '@angular/core';
import '../../../pop-ups/rename-campaign/rename-campaign.component.scss'
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CampaignService } from 'src/app/service/campaign-service';

@Component({
  selector: 'app-daily-reports',
  templateUrl: './daily-reports.component.html',
  styleUrls: ['./daily-reports.component.scss']
})
export class DailyReportsComponent implements OnInit {
 
  loader: boolean = false;
  emailExist: any[] = [];
  isEmailInValid: boolean = false;
  
  submitmail = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')
    ])
  });

  constructor(
    public dialogRef: MatDialogRef<DailyReportsComponent>,
    private CampaignService: CampaignService,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    // Extract existing emails from data
    if (this.data?.dailyReportUsers && this.data.dailyReportUsers.length >= 1) {
      this.data.dailyReportUsers.forEach((obj: any) => {
        const email = obj.recipients?.replace(/[\[\]]/g, "");
        this.emailExist.push(email);
      });
    }
    
    // Subscribe to email value changes to reset duplicate email error
    this.submitmail.get('email')?.valueChanges.subscribe(() => {
      this.isEmailInValid = false;
    });
  }

  submit() {
    if (this.submitmail.valid) {
      const email: string = this.submitmail.value.email || '';     
      const campaignId = this.data.campaignId;
      this.loader = true;
      
      this.CampaignService
        .addUserForDailyCampaign(campaignId, email)
        .subscribe({
          next: (res) => {
            if(res.responseCodeJson.code === 200) {
              this.loader = false;
              this.dialogRef.close(true);
            }
           
          }
        });
    }
  }

  // Helper method to get form control errors
  getEmailErrorMessage() {
    if (this.isEmailInValid) {
      return 'This email is already added to the daily reports';
    }
    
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
