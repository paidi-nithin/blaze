import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';

import { ToastNotificationService } from 'src/app/service/toast-notification.service';

@Component({
  selector: 'app-delete-alert',
  templateUrl: './delete-alert.component.html',
  styleUrls: ['./delete-alert.component.scss']
})
export class DeleteAlertComponent implements OnInit {

  loader:any = false;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<DeleteAlertComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private toastNotification: ToastNotificationService, 
  ){

  }

  ngOnInit(): void {
    console.log(this.data.campaignId);
  }

}
