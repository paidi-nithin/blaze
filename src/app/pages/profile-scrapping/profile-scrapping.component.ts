import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { CommunicationService } from 'src/app/service/communication.service';
import { spreadsheetUrlValidator } from 'src/app/service/validator.service';

@Component({
  selector: 'app-profile-scrapping',
  templateUrl: './profile-scrapping.component.html',
  styleUrls: ['./profile-scrapping.component.scss']
})
export class ProfileScrappingComponent implements OnInit {
  opensettings:any = false
  options:any=['Linked in profile url', "linkedin Profile name"]
  breadcrumbData:any;
  scrapperId:any = '';
  patternMistamtch:any = false;
  category:any
  columnselectControl = this.fb.group({
    selectedOption: [null, Validators.required]
  });

  formControl = this.fb.group({
    Url: [null, [Validators.required]],
   
  });

  constructor(
    private fb: FormBuilder,
    private dialog :MatDialog,
    private communicationService:CommunicationService,
    private router: Router,
    private activateRoute: ActivatedRoute,
    private elementRef: ElementRef,
  ){
    
  }

  ngOnInit(): void {
    this.breadcrumbData = [
      {
        name: 'Home',
        link: '/',
      },
      {
        name: 'Scrap Base',
        link: '/'
      },
      {
        name:'Tittle',
        link:``
      }
    ];
    this.communicationService.triggerButtonClick(true);
    this.scrapperId = this.activateRoute.snapshot.params['id']
    this.category = this.activateRoute.snapshot.queryParams['category']
    this.formControl.get('Url')?.valueChanges.subscribe((value:any) => {
      const urlPattern = /^(https?:\/\/)?(www\.)?docs\.google\.com\/spreadsheets\/d\/[a-zA-Z0-9-_]+\/?.*$/;
      const validUrl = urlPattern.test(value);
      if(!validUrl){
        this.formControl.get('Url')?.setErrors({
          invalid : true
        })
        this. patternMistamtch = true

        

      } else{
        this. patternMistamtch = false;
        this.saveandopenSettings()

      }
      
      
    });
    
   
  }
  
  saveandopenSettings(){
    this.opensettings = true
  }
  
 
  naviagetetoLaunchSettings(){

    if (this.category == 'Withcookies') {
      this.communicationService.CallingProgressbar({ name: 'Connect to LinkedIn' })
      this.router.navigateByUrl(`scrapper-setup/connecttoLinkedIn/${this.scrapperId}`)

    } else {
      this.communicationService.CallingProgressbar({ name: 'Launch settings' })
      this.router.navigateByUrl(`scrapper-setup/launchsettings/${this.scrapperId}`)

    }

    
  }
  

}
