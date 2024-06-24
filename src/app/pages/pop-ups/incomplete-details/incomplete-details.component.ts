import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { JobService } from 'src/app/service/job-service.service';
import { LaunchService } from 'src/app/service/launch.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';

@Component({
  selector: 'app-incomplete-details',
  templateUrl: './incomplete-details.component.html',
  styleUrls: ['./incomplete-details.component.scss']
})
export class IncompleteDetailsComponent implements OnInit {
  loader:any = false;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<IncompleteDetailsComponent>,
    private launchService:LaunchService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastNotification: ToastNotificationService, 
  ){

  }

  ngOnInit(): void {
   
  }
 

}
