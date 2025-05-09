import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { CommonService } from 'src/app/service/common.service';
import { Subscription, filter } from 'rxjs';
import { CampaignService } from 'src/app/service/campaign-service';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { Store } from '@ngrx/store';
import { deleteCampaign, updateCampaign, updateCampaignStatus } from 'src/app/store/actions/data.actions';
import { ShareCampaignModalComponent } from '../pop-ups/share-campaign-modal/share-campaign-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { DeleteAlertComponent } from '../pop-ups/delete-alert/delete-alert.component';
import { CampaignIntegrationSetUpComponent } from '../pop-ups/campaign-integration-set-up/campaign-integration-set-up.component';
import { LimitExcededComponent } from '../pop-ups/limit-exceded/limit-exceded.component';
import { WelcomeDialogComponent } from '../pop-ups/welcome-dialog/welcome-dialog.component';
import { ResetModalComponent } from '../pop-ups/reset-modal/reset-modal.component';
import { CampaignActivityComponent } from './campaign-activity/campaign-activity.component';
import { CollectDetailsComponent } from '../pop-ups/collect-details/collect-details.component';
import { SelectConnectOptionComponent } from '../pop-ups/select-connect-option/select-connect-option.component';

@Component({
  selector: 'app-campaign-details',
  templateUrl: './campaign-details.component.html',
  styleUrls: ['./campaign-details.component.scss']
})
export class CampaignDetailsComponent implements OnInit, OnDestroy {
  storageEventListener: ((event: StorageEvent) => void) | any = null;
  @ViewChild(CampaignActivityComponent) activityComponent!: CampaignActivityComponent;

  isDialogOpen:any =false;
  sharedCampaignsData:any=[]
  campaignId: any;
  currentsource: any;
  integrationFound: boolean = false;
  private routerSubscription: Subscription | undefined;
  campaignDetails: any = {};
  loader: boolean = true;
  breadcrumbData: any = [];
  integrationData:any ={}
  activeTab: string = 'warm-up-health-check';
  pause_playloader: boolean = false;
  deleteLoader: boolean = false;
  resetLoader: boolean = false;

  


  tabs = [
    {
      label: 'Warmup Check',
      link: 'warm-up-health-check',
      id: 'warm-up-health-check-trigger',
      icon: '../../../assets/mat-icons/card.svg',
    },
    {
      label: 'Domain Check',
      link: 'domain-health-check',
      id: 'domain-health-check-trigger',
      icon: '../../../assets/mat-icons/domain-check.svg',
    },
    {
      label: 'Activity',
      link: 'activity',
      id: 'activity-trigger',
      icon: '../../../assets/mat-icons/activity.svg',
    },
    {
      label: 'Settings',
      link: 'setting',
      id: 'setting-trigger',
      icon: '../../../assets/mat-icons/settings.svg',
    },
  ];

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private commonService: CommonService,
    public campaignService: CampaignService,
    private toastNotification: ToastNotificationService,
    private store: Store,
     private dialog: MatDialog,
  ) {

  }

  ngOnInit(): void {
    
   

    

    
    this.updateCampaignId();
   
     this.activeTab = localStorage.getItem('campaignTab') || 'warm-up-health-check'

    // Subscribe to router events to detect changes
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      // Get the new campaign ID and source from the current route
      const newCampaignId = this.activatedRoute.snapshot.params['campaignid'];
      const newSource = this.activatedRoute.snapshot.params['source'] || '';

      // Only update if the campaign ID or source has changed
      if (newCampaignId != this.campaignId ) {
        this.updateCampaignId();
      }
    });

    this.setupStorageEventListener();

    
  }

  ngOnDestroy(): void {
    // Clean up subscription to prevent memory leaks
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
    if (this.storageEventListener) {
      window.removeEventListener('message', this.storageEventListener);
      console.log('Storage event listener successfully removed');
    }
  }

  private updateCampaignId(): void {
    // Get the campaign ID from the current route
    this.loader = true;
    this.campaignId = this.activatedRoute.snapshot.params['campaignid'];
    this.currentsource = this.activatedRoute.snapshot.params['source'] || 'work-campaign-base';
    // Update the campaign ID in the common service
    
    this.commonService.currentCampaignId = this.campaignId;
    this.commonService.currentSource = this.currentsource;
    this.extractCampaignDetails()
  }


  extractCampaignDetails() {
    this.campaignService.getCampaignDetail(this.campaignId).subscribe((res: any) => {
      

      if (res.responseCodeJson.code == 200) {
        this.campaignDetails = res.object;

        
        this.updateBreadcrumbData()
        this.getIntegrationData()
      } else if (res.responseCodeJson.code == 409) {
        this.router.navigate(['/404']);
      }
    })
  }

  updateBreadcrumbData() {
    const formattedSourceName = this.commonService.getFormattedSourceName(this.currentsource);
    this.breadcrumbData = [
      {
        name: 'Home',
        link: '#/work-campaign-base',
      },
      {
        name: formattedSourceName,
        link: `#/${this.currentsource || 'work-campaign-base'}`,
      },
      {
        name: this.campaignDetails.campaignName,
        link: `${this.currentsource}/campaign-details/${this.campaignId}`,
      },
    ];

  }

  getCampaignStatus(status: number) {
    switch (status) {
      case 0:
        return 'Active';
      case 1:
        return 'Completed';
      case 2:
        return 'Error';
      case 3:
        return 'Paused';
      case 4:
        return 'Draft';
      case 5:
        return 'Draft';
      case 6:
        return 'Invalid';
      case 7:
        return 'Underprocessed_Draft';
      default:
        return '';
    }
  }

  renameCampaignValidation(event: Event) {
    const target = event.target as HTMLElement;
    const newCampaignName = target.textContent?.trim() || '';

    if (!newCampaignName) {
      target.textContent = this.campaignDetails.campaignName;
      return;
    }

    if (newCampaignName === this.campaignDetails.campaignName) {
      return;
    }

    // Reset scroll position to avoid visual glitches
    target.scrollLeft = 0;

    const payload = {
      campaignId: this.campaignId,
      userId: this.campaignDetails.userId,
      emoji: this.campaignDetails.emoji,
      color: this.campaignDetails.color,
      companyId: this.campaignDetails.companyId,
      campaignName: newCampaignName,
      dailyIncFactor: this.campaignDetails.dailyIncFactor,
    };

    this.campaignService.updateCampaign(payload).subscribe((res: any) => {
      if (res.responseCodeJson.code === 200) {
        // Create a new campaign details object to ensure immutability
        const updatedCampaignDetails = {
          ...this.campaignDetails,
          campaignName: newCampaignName
        };

        // Update the local state
        this.campaignDetails = updatedCampaignDetails;

        // Dispatch to store with the complete updated object
        this.store.dispatch(updateCampaign({
          source: this.currentsource,
          campaignDetails: updatedCampaignDetails
        }));

        this.toastNotification.addNotification(
          "Campaign name updated successfully",
          "",
          NotificationEnum.SUCCESS
        );

        this.updateBreadcrumbData();
      } else {
        target.textContent = this.campaignDetails.campaignName;
      }
    }, (error) => {
      console.error('Error updating campaign name:', error);
      target.textContent = this.campaignDetails.campaignName;
    });
  }


  onEnterKey(event: any) {
    if (event.key === 'Enter') {
      event.preventDefault();
      // this.renameCampaignValidation(event);
      event.target.blur();
    }
  }

  switchTab(tab: any) {
    localStorage.setItem('campaignTab', tab.link)
    this.activeTab = tab.link;
    
  }


  getIntegrationData(){
    this.campaignService.getInterationData(this.campaignId).subscribe((res: any) => {
      this.loader = false;
      if(res.responseCodeJson.code == 200 && res.responseCodeJson.message == 'user integration found'){
        this.integrationFound = true;
        this.integrationData = res.object;
        this.getSharedCampaignsData()
        
      } else{
        this.integrationFound = false
      }
        
      
    })

  }
getSharedCampaignsData(){
    this.campaignService.getSharedCampaignData(this.campaignId).subscribe((res: any) => {
      this.sharedCampaignsData = res.object;
      this.loader = false;
    })
  }
  openIntegrationModal(){
      // const screenHeight = window.innerHeight;
      // const connectEmailUrl = this.router.serializeUrl(
      //   this.router.createUrlTree(['/verify-code'])
      // );
      // window.open(connectEmailUrl, '_blank', `toolbar=no,menubar=no,location=no,height=${screenHeight+10},width=533,scrollbars=yes,status=yes`);
  
      this.openIntergationsetup()

     
  }



  openIntergationsetup(){
   const dailogref =  this.dialog.open(CollectDetailsComponent, {
      backdropClass: 'backdrop-background',
      data: {
        campaignId: this.campaignId
        
      }
    });

    dailogref.afterClosed().subscribe(result => {
      if (result) {
         const screenHeight = window.innerHeight;
         setTimeout(() => {
          window.open(result, '_blank', `toolbar=no,menubar=no,location=no,height=${screenHeight+10},width=533,scrollbars=yes,status=yes`);
        });
      }
    });



  }

  resetdialog(){
    const dialogRef = this.dialog.open(ResetModalComponent, {
      backdropClass: 'backdrop-background',
      data: {
        // campaignId: this.campaignId
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateCampaignStatus(5);
      } else{
        this.resetLoader = false;
      }
    });

  }


  updateCampaignStatus(status:any){
    if(status==0|| status ==3){
      this.pause_playloader = true;
    } else if(status == 5){
      this.resetLoader = true;
    }
    const payload ={
        campaignId: this.campaignId,
        userId: "string",
        companyId: "string",
        dailyIncFactor: this.campaignDetails.dailyIncFactor,
        maxMailToBeSend: this.campaignDetails.maxMailToBeSend,
        campaignStatus: status,
        promptSubTypeId: this.campaignDetails.promptSubTypeId,
        ...this.campaignDetails
    }


    this.campaignService.updateCampaignStatus(payload).subscribe((res: any) => {
      this.pause_playloader = false;
      this.resetLoader = false;
      if(res.code == 200){
        // console.log("Campaign-details",this.campaignDetails.status);
        // console.log('status',status)
        this.campaignDetails = {
          ...this.campaignDetails,
          status: status
        };
        this.store.dispatch(updateCampaignStatus({
          source: this.currentsource,
          campaignDetails: this.campaignDetails
        }));



        if(status == 0){
        this.toastNotification.addNotification(
          'Yuhuu! We did it again',
          `${this.campaignDetails.campaignName } successfully started.`,
          NotificationEnum.SUCCESS
        )
      }
      else if(status == 3){
        this.toastNotification.addNotification(
          "We love you",
          "even though you stopped the campaign",
          NotificationEnum.INFO
        );
      }
    }
    })
    this.campaignService.activityBadgeCount(this.campaignId);
    if (this.activeTab === 'activity' && this.activityComponent) {
      this.activityComponent.refreshActivityData();
    }
  }

  openDeleteAlert(){
    const dialogRef = this.dialog.open(DeleteAlertComponent, {
        backdropClass: 'backdrop-background',
        data: {
          // campaignId: this.campaignId
        }
      });

      dialogRef.afterClosed().subscribe(result =>{
        if(result){
          this.deleteCampaign(this.campaignId);
          
        }
      })


  }

  deleteCampaign(campaignId: string) {
    this.deleteLoader = true;
    this.campaignService.deleteCampaign(campaignId).subscribe((resp) => {
      this.deleteLoader = false;
      
      if (resp.responseCodeJson.code === 200) {
        this.store.dispatch(deleteCampaign({source:this.currentsource, campaignDetails:this.campaignDetails }));
        this.router.navigate([`#/${this.currentsource}`]);
        this.toastNotification.addNotification(
          'We deleted the campaign. Et tu Brutus?',
          '',
          NotificationEnum.DANGER
        );
        
      }
    });
  }

  openshareModal(){
      const dailogref = this.dialog.open(ShareCampaignModalComponent, {
          backdropClass: 'backdrop-background',
          data:{
            campaignId:this.campaignId
          }
          
        })

  }

  executeReintergation(){
    this.integrationFound = false;
    this.openIntegrationModal()
  }

  setupStorageEventListener(): void {
 
    this.storageEventListener = (event: MessageEvent) => {
      if (!event.data || typeof event.data !== 'object' || this.isDialogOpen) {
        return;
      }
  
      const data = event.data;
  
      if (data.type === 'verification' && data.status) {
        this.isDialogOpen = true;

        if (data.status == '1' ) {
          const dialog = this.dialog.open(CampaignIntegrationSetUpComponent, {
            backdropClass: 'backdrop-background',
            data:{
              campaignId:data.campaignId,
              IntegratedEmail:data.EmailId
              ,
            }
          });
          dialog.afterClosed().subscribe((result) => {
            if(result){
              this.updateCampaignId();
            }
            this.isDialogOpen = false;
          });
        } else if (data.status == '2' ) {
          const dialog = this.dialog.open(LimitExcededComponent, {
            backdropClass: 'backdrop-background',
            disableClose: true
          });
          dialog.afterClosed().subscribe(() => {
            this.isDialogOpen = false;
          });
        }
      }
    };
  
    window.addEventListener('message', this.storageEventListener);
  }


}
