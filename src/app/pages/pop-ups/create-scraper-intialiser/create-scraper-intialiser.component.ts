import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { CommunicationService } from 'src/app/service/communication.service';
import { JobService } from 'src/app/service/job-service.service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';

@Component({
  selector: 'app-create-scraper-intialiser',
  templateUrl: './create-scraper-intialiser.component.html',
  styleUrls: ['./create-scraper-intialiser.component.scss']
})
export class CreateScraperIntialiserComponent implements OnInit {

  showEmoji: any = true;
  showColorPicker: any = false;
  color: string = '';
  num: number = 0;
  arrowPosition: boolean = false;
  submitLoader:any = false

  options:any = [
    {
      type:1,
      name:'LinkedIn Profile Scraper'
    },
    {
      type:2,
      name:'LinkedIn Company Scraper'
    },
    
    
    

  ]

  colorSelections: string[] = [
    '#EEEEEE', '#CCCCCC', '#ACACAC', '#666666', '#444444',
    '#83CC8B', '#61C76C', '#20C933', '#00B514', '#338A17',
    '#AFB5FF', '#8E96FF', '#6B76FF', '#3140FF', '#0013FF',
    '#FFB598', '#FF9E79', '#FF7844', '#FF4700', '#C53700',
    '#FF9FF2', '#FE67E9', '#F638DC', '#FF00DC', '#D600B8',
    '#FFE3AF', '#FFD68C', '#FFC55C', '#FDB22B', '#E89500',
    '#FFB3C8', '#FF8CAD', '#FF4E81', '#FF0049', '#DA0240',
    '#C2F5E9', '#72DDC3', '#20D9D2', '#7BC8C3', '#06A09B',
    '#D0F0FD', '#77D1F3', '#18BFFF', '#4083AC', '#0B76B7',
    '#CFDFFF', '#9CC7FF', '#2D7FF9', '#0067FF', '#0054D1'
  ]
  emojiRandomizer: string[] = [
    '1F600',
    '1F603',
    '1F604',
    '1F601',
    '1F605',
    '1F929',
    '1F60D',
    '1F618',
    '1F619',
    '1F92B',
    '1F636',
    '1F612',
    '1F614',
    '1F924',
    '1F915',
    '1F922',
    '1F976',
    '1F973',
    '1F97A',
    '1F630',
    '1F613',
    '1F971',
    '1F62B',
    '1F927',
    '1F634',
  ];

  formControl = this.fb.group({
    scraperame: ['', Validators.required],
    scrapperIcon: ['', Validators.required],
    scraperBase:['']
  });

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<CreateScraperIntialiserComponent>,
    private jobservice:JobService,
    private toastNotification: ToastNotificationService,
    private communicationservice:CommunicationService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private router: Router,
  ) {

  }






  ngOnInit(): void {
    console.log("Data from the create pop",this.data.type)
    this.assignRandomEmoji()
    this.assignRandomColor()

  }

  onScraperSelect(event: any): void {
    const selectedValue = this.formControl.get('scraperBase')?.value
    console.log('Selected Scraper:', selectedValue);
    // You can do more with the selected value here
  }

  onSelectEmoji(event: any) {
    this.formControl.controls['scrapperIcon']?.setValue(event.emoji.unified);
    this.showEmoji = false;
  }

  assignRandomEmoji(): void {
    const randomIndex = Math.floor(Math.random() * this.emojiRandomizer.length);
    const randomEmoji = this.emojiRandomizer[randomIndex];
    this.formControl.controls['scrapperIcon'].setValue(randomEmoji);
  }
  assignRandomColor(): void {
    const randomIndex = Math.floor(Math.random() * this.colorSelections.length);
    const randomColor = this.colorSelections[randomIndex];
    this.color = randomColor
  }
  submitscraper(){
    let type = this.data.type
    if(type == undefined){
      type = this.formControl.get('scraperBase')?.value


    }
  this.submitLoader = true;
    
    const submitingObject = {
      type:type,
      title: this.formControl.controls['scraperame']?.value,
      color: this.color,
      emoji: this.formControl.controls['scrapperIcon']?.value,
    }
    this.jobservice.createJobScrapper(submitingObject).subscribe((res:any)=>{
      this.submitLoader = false;
      if(res.code ==200){

        switch (type){
          case 1:
            this.router.navigateByUrl('')
            break;
          case 2:
            this.router.navigateByUrl('/linkedin-company-scraper')
            break;
        }
        
          
        
        this.dialogRef.close({status:true,type});
        this.communicationservice.callRetriveDashBoardData(type)
        this.toastNotification.addNotification(
          "Scraper created successfully",
          "",
          NotificationEnum.SUCCESS
        )

      } else{
        this.dialogRef.close()
      }
    })
  }


}
