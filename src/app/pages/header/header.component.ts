import { Component, Input, OnInit, HostListener, ViewChild, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, Validators } from '@angular/forms';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { JobService } from 'src/app/service/job-service.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @ViewChild('titleInput') titleInput: any;
  @Input() breadcrumbdata: any;
  @Output() JobdataEmitter = new EventEmitter<any>();
  @Output() Jobdetailsobject = new EventEmitter<any>();
  breadcrumbData: any;
  JobId: any;
  title:any;
  headerLoader:any =false;
  showInputElement:any = false;
  Jobdetails:any;

  TittleFormControl = this.fb.group({
    title: [null, Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private activateRoute: ActivatedRoute,
    private dialog: MatDialog,
    private router: Router,
    private toastNotification: ToastNotificationService,
    private JobService:JobService

  ) {}

  ngOnInit(): void {
    
    this.JobId = this.activateRoute.snapshot.params['id']
    this.breadcrumbData = [
      { name: 'Home', link: '/' },
      { name: 'Scrap Base', link: '/' },
      { name: 'Tittle', link: `scrapper-details/${this.JobId}` }
    ];
    
    this.retriveJobDetails(this.JobId)
  }
  ngAfterViewInit() {
    this.titleInput?.nativeElement.focus();
  }
  public retriveJobDetails(id:any){
    this.headerLoader=true;
    this.JobService.retriveJobsbyId(id).subscribe((res:any) =>{
      this.headerLoader = false;
      if(res.responseCodeJson.code ==200){
        this.Jobdetails = res.object
        this.TittleFormControl.get('title')?.setValue(this.Jobdetails.jobs.jobTitle)
        this.title = this.Jobdetails.jobs.jobTitle
        
        
        this.emitData()

      }
    })
    
  }

  openTittleIntailiser(event: MouseEvent): void {
    event.stopPropagation();
    this.showInputElement = true;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.showInputElement) {
      this.showInputElement = false;
      this.TittleFormControl.get('title')?.setValue(this.title);
    }
  }

  onContainerClick(event: MouseEvent): void {
    event.stopPropagation();
  }

  submitTitle(): void {
    if (this.TittleFormControl.valid) {
      const newTitle:any = this.TittleFormControl.get('title')?.value;
      this.title = newTitle;
      this.showInputElement = false;

      // Call your API here
      this.callApiToUpdateTitle(newTitle);
    }
  }

  callApiToUpdateTitle(title: string): void {
    this.JobService.changeTitle(this.JobId,title).subscribe((res:any)=>{
      if(res.code==200){
        this.toastNotification.addNotification(
          "updated successfully",
          "",
          NotificationEnum.SUCCESS
        )

      }
    })
    
  }

  emitData() {
    this.JobdataEmitter.emit(this.Jobdetails);
    this.Jobdetailsobject.emit(this.Jobdetails)
  }

  

  getClassForJobStatus(statusType:any){

    switch (statusType){
      case 'Incomplete setup':
        return 'Incomplete-setup'
      case 'Failed':
        return 'error-status'
      default:
        return 'success-status'

    }

  }
}
