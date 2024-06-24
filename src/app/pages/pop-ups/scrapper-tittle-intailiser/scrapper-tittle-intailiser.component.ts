import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { JobService } from 'src/app/service/job-service.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';

@Component({
  selector: 'app-scrapper-tittle-intailiser',
  templateUrl: './scrapper-tittle-intailiser.component.html',
  styleUrls: ['./scrapper-tittle-intailiser.component.scss']
})
export class ScrapperTittleIntailiserComponent implements OnInit {
  formControl = this.fb.group({
    Name: [null, [Validators.required]],
   
  });
  loader:any = false;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ScrapperTittleIntailiserComponent>,
    private Jobservice:JobService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastNotification: ToastNotificationService, 
  ){

  }
  ngOnInit(): void {
    if (this.data && this.data.currentName) {
      this.formControl.controls['Name'].setValue(this.data.currentName);
    }
    
   
  }

  submit(){
    const namecontrol = this.formControl.controls['Name'].value;
    this.loader = true
    this.Jobservice.changeTitle(this.data.id,namecontrol).subscribe((res:any) =>{
      this.loader = false;
      if(res.code ==200){
        this.dialogRef.close(true)
        this.toastNotification.addNotification(
          "Scraper updated successfully",
          "",
          NotificationEnum.SUCCESS
        )

      }
    })
  }

}
