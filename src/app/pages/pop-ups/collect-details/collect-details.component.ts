import { Component, ElementRef, Inject, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CampaignService } from 'src/app/service/campaign-service';
import { SelectConnectOptionComponent } from '../select-connect-option/select-connect-option.component';
import { error } from 'jquery';

@Component({
  selector: 'app-collect-details',
  templateUrl: './collect-details.component.html',
  styleUrls: ['./collect-details.component.scss']
})
export class CollectDetailsComponent implements OnInit {
  @ViewChild('listnameInput') listnameInput!: ElementRef;

  loader: any = false;

  invalidMailList: string[] = [
    'gmail.com',
    'yahoo.com',
    'hotmail.com',
    'aol.com',
    'hotmail.co.uk',
    'hotmail.fr',
    'msn.com',
    'yahoo.fr',
    'wanadoo.fr',
    'orange.fr',
    'comcast.net',
    'yahoo.co.uk',
    'yahoo.com.br',
    'yahoo.co.in',
    'live.com',
    'rediffmail.com',
    'free.fr',
    'gmx.de',
    'web.de',
    'yandex.ru',
    'ymail.com',
    'libero.it',
    'outlook.com',
    'uol.com.br',
    'bol.com.br',
    'mail.ru',
    'cox.net',
    'hotmail.it',
    'sbcglobal.net',
    'sfr.fr',
    'live.fr',
    'verizon.net',
    'live.co.uk',
    'googlemail.com',
    'yahoo.es',
    'ig.com.br',
    'live.nl',
    'bigpond.com',
    'terra.com.br',
    'yahoo.it',
    'neuf.fr',
    'yahoo.de',
    'alice.it',
    'rocketmail.com',
    'att.net',
    'laposte.net',
    'facebook.com',
    'bellsouth.net',
    'yahoo.in',
    'hotmail.es',
    'charter.net',
    'yahoo.ca',
    'yahoo.com.au',
    'rambler.ru',
    'hotmail.de',
    'tiscali.it',
    'shaw.ca',
    'yahoo.co.jp',
    'sky.com',
    'earthlink.net',
    'optonline.net',
    'freenet.de',
    't-online.de',
    'aliceadsl.fr',
    'virgilio.it',
    'home.nl',
    'qq.com',
    'telenet.be',
    'me.com',
    'yahoo.com.ar',
    'tiscali.co.uk',
    'yahoo.com.mx',
    'voila.fr',
    'gmx.net',
    'mail.com',
    'planet.nl',
    'tin.it',
    'live.it',
    'ntlworld.com',
    'arcor.de',
    'yahoo.co.id',
    'frontiernet.net',
    'hetnet.nl',
    'live.com.au',
    'yahoo.com.sg',
    'zonnet.nl',
    'club-internet.fr',
    'juno.com',
    'optusnet.com.au',
    'blueyonder.co.uk',
    'bluewin.ch',
    'skynet.be',
    'sympatico.ca',
    'windstream.net',
    'mac.com',
    'centurytel.net',
    'chello.nl',
    'live.ca',
    'aim.com',
    'bigpond.net.au',
  ]

  submitmail = new FormGroup({
    FullName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email,  this.checkInvalidDomain.bind(this)])


  })




  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    public campaignService: CampaignService,
    public dialogRef: MatDialogRef<CollectDetailsComponent>,
    private dialog: MatDialog
  ) {


  }




  ngOnInit(): void {


  }

  onEmailInput() {
    const emailControl = this.submitmail.get('email');
    emailControl?.markAsTouched();
    emailControl?.updateValueAndValidity();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      if (this.listnameInput?.nativeElement) {
        this.listnameInput.nativeElement.focus();
      } else {
        console.warn("listnameInput is not available");
      }
    }, 500); // Increase delay to 500ms
  }

  submit() {
    this.loader = true;

    if(this.submitmail.valid){
      this.campaignService.getProvider(this.submitmail.value.email).subscribe(
        (res: any) => {
          if (res.responseCodeJson.code == 200) {
            if (res.object === 'gmail') {
              this.loader = false;
              this.openSetupForGoogle();
            } else {
              this.connectEmail();
              // release the changes
            }
          }
        },
        (err: any) => {
          this.loader = false;
          const emailControl = this.submitmail.get('email');
          emailControl?.markAsTouched();
          
          // Set a custom error on the email control
          emailControl?.setErrors({ 'invalidDomain': true });
          console.log(err);
          
        }
      );
    }
   
  }
  

  connectEmail() {

    this.campaignService.RetriveOathUrl(this.submitmail.value.FullName, this.submitmail.value.email).subscribe((res: any) => {
      this.loader = false;
      if (res.responseCodeJson.code == 200) {
        this.dialogRef.close(res.object);
      }


    })


  }


  openSetupForGoogle() {
    const dailogref = this.dialog.open(SelectConnectOptionComponent, {
      backdropClass: 'backdrop-background',
      data: {
        campaignId: this.data.campaignId,
        FullName: this.submitmail.value.FullName,
        email: this.submitmail.value.email
      }
    })

    dailogref.afterClosed().subscribe(result => {
      if (result) {
        this.dialogRef.close(result);

      }
    });

  }


 


  checkInvalidDomain(control: AbstractControl): ValidationErrors | null {
    const email = control.value;
    if (email && typeof email === 'string') {
      const parts = email.split('@');
      if (parts.length === 2) {
        const domain = parts[1].toLowerCase();
        if (this.invalidMailList.includes(domain)) {
          return { invalidDomain: true };
        }
      }
    }
    return null;
  }


  // Add this method to the component
closeDialog() {
  
  
  // Close the dialog
  this.dialogRef.close();
}

  
}



