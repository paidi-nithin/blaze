import { Component, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { UserService } from 'src/app/service/user-service.service';

@Component({
  selector: 'app-welcome-dialog',
  templateUrl: './welcome-dialog.component.html',
  styleUrls: ['./welcome-dialog.component.scss']
})
export class WelcomeDialogComponent implements OnInit {

  steps:any = [
    {
      id: 'create-campaign',
      title: 'Create a Warming Email Campaign',
      text: 'Start by creating a warming email campaign to begin the process.',
      imageUrl : "../../../../assets/icons/icon-wallet.svg"
    },
    {
      id: 'integrate-email',
      title: 'Connect your Email',
      text: 'Next, connect your email account to ensure successful warm-ups.',
      imageUrl : "../../../../assets/icons/integration-icon.svg"
    },
    {
      id: 'save-settings',
      title: 'Save & Start Campaign',
      text: 'Finally, save your settings and start the campaign to warm up your emails.',
      imageUrl : "../../../../assets/icons/setting_Icon_Popup_Modal.svg"
    }
  ];
  


  constructor(
    private dialogRef: MatDialogRef<WelcomeDialogComponent>,
    private userinfoservice:UserService
  ) { }

  ngOnInit(): void {
  }


  onClose() {
    this.dialogRef.close()
  }

  startTrail(){
    this.dialogRef.close('start')
  }

  Skip(){
    this.userinfoservice.UpdateonboardStatus().subscribe((res:any) =>{
      if(res.code ==200){
        const userobject =   JSON.parse(localStorage.getItem('usrCompObj') || '');
        const userData = {
          ...userobject,
          onboarding:1
        };

        localStorage.setItem('usrCompObj',JSON.stringify(userData));
        this.dialogRef.close('skip')
      

        }
    })
    
  }

}
