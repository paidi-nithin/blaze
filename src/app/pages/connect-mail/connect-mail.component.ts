import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CampaignService } from 'src/app/service/campaign-service';

@Component({
  selector: 'app-connect-mail',
  templateUrl: './connect-mail.component.html',
  styleUrls: ['./connect-mail.component.scss']
})
export class ConnectMailComponent implements OnInit {
  
  emailForm: FormGroup;
  loading = false;
  integratedEmails: string[] = [];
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

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private campaignService: CampaignService,
  ) {
    this.emailForm = this.fb.group({
      email: ['', [Validators.required, Validators.email, this.checkIntegratedEmail.bind(this),this.checkInvalidDomain.bind(this)]],
      fullname: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {
      if (params['integratedEmails']) {
        this.integratedEmails = JSON.parse(params['integratedEmails']);
        this.integratedEmails = this.integratedEmails.map((email: any) => email.email);
      }
      
    });
    
    
   
  }

  onEmailInput() {
    const emailControl = this.emailForm.get('email');
    emailControl?.markAsTouched();
    emailControl?.updateValueAndValidity();
  }
  

  connectEmail() {
    if (this.emailForm.valid) {
      this.loading = true;
      const credentials = this.emailForm.value;
      const screenHeight = window.innerHeight;
      this.campaignService.RetriveOathUrl(credentials.fullname, credentials.email).subscribe((res:any)=>{
        this.loading = false;
        if(res.responseCodeJson.code == 200){
         window.location.href = res.object;
        }
        else{
          this.loading = false;
        }

      })
      
     
    }
  }

  checkIntegratedEmail(control: AbstractControl): ValidationErrors | null {
    const email = control.value;
   
    if (this.integratedEmails.includes(email)) {
      return { alreadyIntegrated: true };
    }
    return null;
  }

  goToGoogleGuide(){
    window.open('https://developers.google.com/terms/api-services-user-data-policy#additional_requirements_for_specific_api_scopes', "_blank");
  }

  checkInvalidDomain(control: AbstractControl): ValidationErrors | null {
    const email = control.value;
    if (email) {
      const domain = email.split('@')[1];
      if (this.invalidMailList.includes(domain)) {
        return { invalidDomain: true };
      }
    }
    return null;
  }

}
