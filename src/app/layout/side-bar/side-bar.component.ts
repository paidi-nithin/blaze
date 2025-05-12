import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { LayoutService } from 'src/app/service/layout.service';
import { Store } from '@ngrx/store';
import { addNewCampaign, addToArchives, addToFavorites, addToTrash, deleteCampaign, loadData, removeFromFavorites, updateCampaign } from 'src/app/store/actions/data.actions';
import { selectWorkCampaigns, selectMyCampaigns, selectFavoriteCampaigns, 
         selectSharedByMeCampaigns, selectSharedWithMeCampaigns, 
         selectLoading,
         selectDataState} from 'src/app/store/selectors/data.selectors';
import { Subscription } from 'rxjs';
import { Router, ActivatedRoute, ActivatedRouteSnapshot } from '@angular/router';
import { CommonService } from 'src/app/service/common.service';
import { MatDialog } from '@angular/material/dialog';
import { DeleteAlertComponent } from 'src/app/pages/pop-ups/delete-alert/delete-alert.component';
import { CreateCampaignComponent } from 'src/app/pages/pop-ups/create-campaign/create-campaign.component';
import { CampaignService } from 'src/app/service/campaign-service';
import { MatMenu } from '@angular/material/menu';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { SearchCampaignDailogComponent } from 'src/app/pages/pop-ups/search-campaign-dailog/search-campaign-dailog.component';
import { UpdateCampaignComponent } from 'src/app/pages/pop-ups/update-campaign/update-campaign.component';


@Component({
  selector: 'app-side-bar',
  templateUrl: './side-bar.component.html',
  styleUrls: ['./side-bar.component.scss', '../../../assets/styles/default-modal-style.scss']
})
export class SideBarComponent implements OnInit, OnDestroy {

  width = 255;
  private subscriptions: Subscription[] = [];
  loading = true;
  currentRoute: string = '';
  currentcampaignId: string = '';
  trashloader:any=false
  favloader:any=false
  deleteloader:any = false;
  archiveloader:any = false;
  addtowbloader:any = false;
  removebaseloader:any = false;
  
  treeData : any[] = [
    {
      name: 'Work Campaign Base',
      childrens : [],
      id: 'work-campaign-base-guide-tip',
      expanded: false,
      path: 'work-campaign-base'
    },
    {
      name: 'My Favorite',
      childrens : [],
      id: 'my-favorite-guide-tip',
      expanded: false,
      path: 'my-fav'
    },
    {
      name: 'Shared with me',
      childrens : [],
      id: 'shared-with-me-guide-tip',
      expanded: false,
      path: 'shared-with-me'
    },
    {
      name: 'Shared by me',
      childrens : [],
      id: 'shared-by-me-guide-tip',
      expanded: false,
      path: 'shared-by-me'
    },
    {
      name: 'My Campaign Base',
      childrens: [],
      id: 'my-campaign-base-guide-tip',
      expanded: false,
      path: 'my-campaign-base'
    }
  ];
  
  constructor(
    public layoutService: LayoutService,
    private store: Store,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    public commonService: CommonService,
    private dialog: MatDialog,
    private campaignService: CampaignService,
    private toastNotification: ToastNotificationService,
  ) { }

  get getNavStatus(): Boolean {
    let bool = this.layoutService.getSidebarStatus;
    return bool;
  }

  ngOnInit(): void {
   
    // this.createCampaign()

    this.subscriptions.push(
      this.store.select(selectDataState).subscribe((state: any) => {
        if(state){
          this.treeData[0].childrens = state.workCampaignbasedata.map((campaign: any) => ({
            name: campaign.campaignName,
            id: campaign.campaignId,
            emoji: campaign.emoji,
            color: campaign.color,
            status: campaign.status,
            ...campaign
          }));

          
        }
      })
    );
    

     // Subscribe to route changes
     this.subscriptions.push(
      this.router.events.subscribe(() => {
        this.currentRoute = this.router.url;
        this.currentRoute = this.router.url.split('/')[1];
        // console.log("this.current route",this.currentRoute)
        this.treeData.map((item: any) => {
          if (item.path === this.commonService.currentSource) {
            item.expanded = true;
          } else {
            item.expanded = false;
          }
        });
       
      })
    );


    


   
   
    

    this.subscriptions.push(
      this.store.select(selectLoading).subscribe(isLoading => {
        this.loading = isLoading;
      })
    );
    
    // Subscribe to the Work Campaign Base data
    this.subscriptions.push(
      this.store.select(selectWorkCampaigns).subscribe((data:any) => {

        if (data) {
          this.treeData[0].childrens = data.map((campaign: any) => ({
            name: campaign.campaignName,
            id: campaign.campaignId,
            emoji: campaign.emoji,
            color: campaign.color,
            status: campaign.status,
            ...campaign
          }));
        }
      })
    );
    
    // Subscribe to My Favorite data
    this.subscriptions.push(
      this.store.select(selectFavoriteCampaigns).subscribe((data: any) => {
        if (data) {
          this.treeData[1].childrens = data.map((campaign: any) => ({
            name: campaign.campaignName,
            id: campaign.campaignId,
            emoji: campaign.emoji,
            color: campaign.color,
            status: campaign.status,
            ...campaign
          }));
        }
      })
    );
    
    // Subscribe to Shared with me data
    this.subscriptions.push(
      this.store.select(selectSharedWithMeCampaigns).subscribe((data: any) => {
        if (data ) {
          this.treeData[2].childrens = data.map((campaign: any) => ({
            name: campaign.campaignName,
            id: campaign.campaignId,
            emoji: campaign.emoji,
            color: campaign.color,
            status: campaign.status,
            ...campaign
          }));
        }
      })
    );
    
    // Subscribe to Shared by me data
    this.subscriptions.push(
      this.store.select(selectSharedByMeCampaigns).subscribe((data: any) => {
        if (data) {
          this.treeData[3].childrens = data.map((campaign: any) => ({
            name: campaign.campaignName,
            id: campaign.campaignId,
            emoji: campaign.emoji,
            color: campaign.color,
            status: campaign.status,
            ...campaign
          }));
        }
      })
    );
    
    // Subscribe to My Campaign Base data
    this.subscriptions.push(
      this.store.select(selectMyCampaigns).subscribe((data: any) => {
        if (data ) {
          this.treeData[4].childrens = data.map((campaign: any) => ({
            name: campaign.campaignName,
            id: campaign.campaignId,
            emoji: campaign.emoji,
            color: campaign.color,
            status: campaign.status,
            ...campaign
          }));
        }
      })
    );



  } 
  ngOnDestroy(): void {
    // Clean up subscriptions to prevent memory leaks
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  navigateTo(each: any): void {
    this.commonService.currentCampaignId=''
    this.commonService.currentSource = each.path;
    this.router.navigate([`#/${each.path}`]);
    // this.router.navigateByUrl(`/#/${each.path}`);
  }

  toggleData(each: any): void {
    each.expanded = !each.expanded;
    
 
}

navigateTodetails(sub: any, parentpath: any) {
  this.commonService.currentCampaignId = sub.id;
  this.commonService.currentSource = parentpath;
  this.router.navigate([`${parentpath}/campaign-details/${sub.id}`]);

}

// deleteCampaign(campaignId: any) {
   
//  const dialogref =  this.dialog.open(DeleteAlertComponent, {
//     backdropClass: 'backdrop-background',
//     data: {
//       campaignId: campaignId,
//     }
//   })





// }

createCampaign() {
  this.dialog.open(CreateCampaignComponent, {
    backdropClass: 'backdrop-background',
    
  })
}




openInNewTab(campaignDetails: any, menu: MatMenu, event: any, parentpath: any) {
  const url = this.router.serializeUrl(
    this.router.createUrlTree([`${parentpath}/campaign-details/${campaignDetails.id}`])
  );
  
  window.open(url, '_blank');
  
  menu.closed.emit();
}



addToFavorites(campaignDetails: any,menu:MatMenu,event: any) {
  this.favloader=true;
  event.stopPropagation();
  this.campaignService.addToFav(campaignDetails.id).subscribe((res: any) => {
    this.favloader=false;
    if(res.responseCodeJson.code ==200){
      menu.closed.emit();
      this.store.dispatch(addToFavorites({ campaignDetails }));
      this.toastNotification.addNotification(
        "Added to Favorites",
        "",
        NotificationEnum.SUCCESS
      );


    } else if(res.responseCodeJson.code ==409){
      this.toastNotification.addNotification(
        "Campaign already in favourite",
        "",
        NotificationEnum.DANGER
      );


    }
    
  })
 
}


archive(campaignDetails: any,menu:MatMenu,event: any) {
  this.archiveloader=true;
  event.stopPropagation();
  this.campaignService.addToArchive(campaignDetails.id).subscribe((res: any) => {
    this.archiveloader=false;
    if(res.code ==200){
      menu.closed.emit();
      this.store.dispatch(addToArchives({ campaignDetails }));
      this.toastNotification.addNotification(
        "Campaign Archived",
        "",
        NotificationEnum.SUCCESS
      );
    }
  })
}

trash(campaignDetails: any,menu:MatMenu,event: any,source: any) {
  this.trashloader=true;
  event.stopPropagation();
  this.campaignService.addToTrash(campaignDetails.id).subscribe((res: any) => {
    this.trashloader=false;
    if(res.responseCodeJson.code ==200){
      menu.closed.emit();
      this.store.dispatch(addToTrash({ campaignDetails }));
      this.store.dispatch(deleteCampaign({ source, campaignDetails }));
      this.commonService.removeCampaign(campaignDetails.id)
      this.toastNotification.addNotification(
        "Campaign Trashed",
        "",
        NotificationEnum.SUCCESS
      );
    }
  })
}

openDeleteAlert(campaignDetails: any, menu: MatMenu, event: any, source: any){
  event.stopPropagation();
  const dialogRef = this.dialog.open(DeleteAlertComponent, {
      backdropClass: 'backdrop-background',
      data: {
        // campaignId: this.campaignId
      }
    });

    dialogRef.afterClosed().subscribe(result =>{
      if(result){
        this.deleteloader = true;
        this.removeIntegration(campaignDetails, menu, event, source);
        
        
      }
    })


}

removeIntegration(campaignDetails: any, menu: MatMenu, event: any, source: any) {
  this.campaignService
    .removeEmailIntegration(campaignDetails.id)
    .subscribe((resp) => {
      if (resp.code === 200 || resp.code === 402 || resp.code === 409) {
        // this.setVerifyStatus(false);
        this.deleteCampaign(campaignDetails, menu, event, source);
      }
    });
}




deleteCampaign(campaignDetails: any, menu: MatMenu, event: any, source: any) {

  this.campaignService.deleteCampaign(campaignDetails.id).subscribe((res: any) => {
    this.deleteloader = false;
    if(res.responseCodeJson.code == 200) {
      menu.closed.emit();
      this.commonService.removeCampaign(campaignDetails.id);

      // Pass the source parameter to the action
      this.store.dispatch(deleteCampaign({ source, campaignDetails }));
      if(this.commonService.currentCampaignId === campaignDetails.id) {
        this.router.navigate([`#/${source}`]);
      }

      this.toastNotification.addNotification(
        "Campaign Deleted",
        "",
        NotificationEnum.DANGER // Note: Fixed the enum value to match your notification types
      );
    }
  });

}

removeFromFavorites(campaignDetails: any, menu: MatMenu, event: any) {
  this.favloader=true;
  event.stopPropagation();
  this.campaignService.removeFromFav(campaignDetails.id).subscribe((res: any) => {
    this.favloader=false;
    if(res.responseCodeJson.code ==200){
      menu.closed.emit();
      this.store.dispatch(removeFromFavorites({ campaignDetails }));
      this.toastNotification.addNotification(
        "Removed from Favorites",
        "",
        NotificationEnum.SUCCESS
      );
    }
  })

}

addtowb(campaignDetails: any, menu: MatMenu, event: any) {
  this.addtowbloader=true;
  event.stopPropagation();
  this.campaignService.addToWorkBase(campaignDetails.id).subscribe((res: any) => {
    this.addtowbloader=false;
    if(res.responseCodeJson.code ==200){
      this.store.dispatch(deleteCampaign({ source:'my-campaign-base', campaignDetails }));
      this.store.dispatch(addNewCampaign({ source:'workCampaignbasedata', campaignDetails:  { ...campaignDetails,id:campaignDetails.campaignId }}));
      this.commonService.callCampaignData(true)
      menu.closed.emit();
      this.toastNotification.addNotification(
        "Added to workbase",
        "",
        NotificationEnum.SUCCESS
      );
    }
  })
}

removefrombase(campaignDetails: any, menu: MatMenu, event: any,source:string) {
  this.removebaseloader=true;
  event.stopPropagation();
  this.campaignService.removeFromWorkBase(campaignDetails.id).subscribe((res: any) => {
    this.removebaseloader=false;
    if(res.responseCodeJson.code ==200){
      this.store.dispatch(deleteCampaign({ source, campaignDetails }));
      this.commonService.removeCampaign(campaignDetails.id);
      menu.closed.emit();
      this.toastNotification.addNotification(
        "Removed from workbase",
        "",
        NotificationEnum.SUCCESS
      );
    }
  })
}

 UpdateCampaign(campaignDetails: any, menu: MatMenu, event: any,source:string) {
   
   const dialogref =  this.dialog.open(UpdateCampaignComponent, {
      backdropClass: 'backdrop-background',
      data: {
        campaignDetails: campaignDetails
      }
    })

    dialogref.afterClosed().subscribe((result:any) => {
      if (result) {

        let updatedItem = {}
       updatedItem = {
          ...campaignDetails,
          ...result
        }
        if(source === 'my-campaign-base'|| source =='work-campaign-base'){
          this.commonService.UpdateCampaign(updatedItem)
      
        }

        this.store.dispatch(updateCampaign({
                  source: source,
                  campaignDetails: updatedItem
                }));



        
      }
    });
    
  }

opensearchdialog(){
  this.dialog.open(SearchCampaignDailogComponent, {
    backdropClass: 'backdrop-background',
    
  });
}



// @HostListener('window:keydown', ['$event'])
// handleKeyboardEvent(event: KeyboardEvent) {
//   // Check if Ctrl+K is pressed
//   if (event.ctrlKey && event.key === 'k') {
//     event.preventDefault(); // Prevent default browser behavior
//     this.opensearchdialog();
//   }
// }
}