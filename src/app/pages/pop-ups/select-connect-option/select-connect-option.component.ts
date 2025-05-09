import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { CampaignService } from 'src/app/service/campaign-service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-select-connect-option',
  templateUrl: './select-connect-option.component.html',
  styleUrls: ['./select-connect-option.component.scss']
})
export class SelectConnectOptionComponent implements OnInit {
  ClentId:any = environment.clientID
  loading:boolean = false
  selecetedOption:any = null

  connectOptions:any=[
    {

      tittle:'oAuth',
      data:[
        {
        text:'Easier to setup.',
        img:'Tick-green-info.svg'
      },
      {
        text:'More stable and less disconnects.',
        img:'Tick-green-info.svg'
      },
      {
        text:'Available for GSuite accounts.',
        img:'Tick-green-info.svg'
      },
    
    ]

    },
    {

      tittle:'App password',
      data:[
        {
        text:'Available for personal accounts.',
        img:'Tick-green-info.svg'
      },
      {
        text:'Requires 2-factor authentication.',
        img:'tick-info-icon.svg'
      },
      {
        text:'More prone to disconnects.',
        img:'tick-info-icon.svg'
      },
    
    ]

    },
  ]

  constructor(
    public dialogRef: MatDialogRef<SelectConnectOptionComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
     private toastNotification: ToastNotificationService,
     private campaignService: CampaignService,
     private matdialog: MatDialog
  ) { }


  ngOnInit(): void {


    
  }


  CopyClientId(){
    navigator.clipboard.writeText(environment.clientID).then(() => {
      this.toastNotification.addNotification(
        'Copied',
        '',
        NotificationEnum.INFO
      );
     
      
    }).catch((error) => {
      console.error('Unable to copy text to clipboard:', error);
    });
  }

  selectOption(option:any){
    this.selecetedOption = option
  }

  connectEmail() {
      this.loading = true;
      this.campaignService.RetriveOathUrl(this.data.FullName, this.data.email).subscribe((res:any)=>{
        this.loading = false;
        if(res.responseCodeJson.code == 200){
          // const screenHeight = window.innerHeight;
          
          // window.open(res.object, '_blank', `toolbar=no,menubar=no,location=no,height=${screenHeight+10},width=533,scrollbars=yes,status=yes`);
          this.dialogRef.close(res.object);
        }
        else{
          this.loading = false;
        }

      })
      
     
    }

    colseAlldialogs(){
      this.matdialog.closeAll()

    }
  }

  



