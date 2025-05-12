import { Component, ElementRef, OnDestroy, OnInit, ViewChild, HostListener } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { CampaignService } from 'src/app/service/campaign-service';
import { CommonService } from 'src/app/service/common.service';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { Store } from '@ngrx/store';
import { selectArchiveCampaigns, selectFavoriteCampaigns, selectLoading, selectSharedByMeCampaigns, selectSharedWithMeCampaigns, selectTrashCampaigns } from 'src/app/store/selectors/data.selectors';
import { MatMenu } from '@angular/material/menu';
import { addNewCampaign, addToArchives, addToFavorites, addToTrash, deleteCampaign, loadData, removeFromFavorites, updateCampaign } from 'src/app/store/actions/data.actions';
import { ToastNotificationService } from 'src/app/service/toast-notification.service';
import { NotificationEnum } from 'src/app/model/enum/notification-enum';
import { CreateCampaignComponent } from '../pop-ups/create-campaign/create-campaign.component';
import { MatDialog } from '@angular/material/dialog';
import { SearchCampaignDailogComponent } from '../pop-ups/search-campaign-dailog/search-campaign-dailog.component';
import { DeleteAlertComponent } from '../pop-ups/delete-alert/delete-alert.component';
import { UpdateCampaignComponent } from '../pop-ups/update-campaign/update-campaign.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {
  @ViewChild('campaignListContainer') campaignListContainer: ElementRef | undefined;

  source: any;
  breadcrumbData: any = [];
  pagenumber: any = 0;
  campaignData: any = [];
  loader: boolean = true;
  isLoadingMore: boolean = false;
  hasMoreData: boolean = true;
  private routeSubscription: Subscription | undefined;
  private subscriptions: Subscription[] = [];
  trashloader: any = false
  favloader: any = false;
  removefavloader: any = false;
  deleteloader: any = false;
  archiveloader: any = false;
  workCampaignBaseLoader: any = false;
  restoreloader: any = false;
  removebaseloader: any = false;
  removearchiveloader: any = false;


  constructor(
    private router: Router,
    private activateroute: ActivatedRoute,
    public commonService: CommonService,
    private campaignService: CampaignService,
    private store: Store,
    private toastNotification: ToastNotificationService,
    private dialog: MatDialog,
  ) { }

  ngOnInit(): void {
    this.updateSourceFromRoute();


    this.loader = true;
    // subscriber to remove the campaign from the  campaign Data if the source is work base or my campaign base
    this.subscriptions.push(
      this.commonService.callForRemovethecampaignObservable$.subscribe((campaignId: any) => {
        this.campaignData = this.campaignData.filter((campaign: any) => campaign.campaignId !== campaignId);
      })
    )


    this.subscriptions.push(
      this.commonService.callForretrivingthecampaignObservable$.subscribe((res: any) => {
        this.updateSourceFromRoute();
      })


    )

    this.subscriptions.push(
      this.commonService.callForUpdatethecampaignObservable$.subscribe((campaigndetails: any) => {
        if(campaigndetails){
          let updatedItem={}
          this.campaignData = this.campaignData.map((item: any) => {
            if (item.campaignId === campaigndetails.campaignId) {
               updatedItem = {
                ...item,
                campaignName: campaigndetails.campaignName,
                color: campaigndetails.color,
                emoji: campaigndetails.emoji
              };
              
              // Log the updated item to console
              
              
              return updatedItem;
            }
            return item;
          });

        }
        
      })
    )



    this.subscriptions.push(
      this.store.select(selectLoading).subscribe(isLoading => {
        if(this.source != 'my-campaign-base'&& this.source != 'work-campaign-base') {
          this.loader = isLoading;
        }
       
      })
    );

    // Subscribe to route changes to update source
    this.routeSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {

      this.loader = true;
      this.updateSourceFromRoute();
    });

  }

  ngOnDestroy(): void {
    // Clean up all subscriptions to prevent memory leaks
    if (this.routeSubscription) {
      this.routeSubscription.unsubscribe();
    }

    // Clean up all other subscriptions
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  updateSourceFromRoute(): void {
    // Get source from current route parameters
    this.loader = true;
    this.source = this.activateroute.snapshot.params['source'];
    this.commonService.currentSource = this.source;
    this.commonService.currentCampaignId = '';
    this.shiftProfile()

    this.loader = true;
    // Reset data and load based on new source
    this.resetData();
    this.updateBreadcrumbData();

    // Clear previous subscriptions before loading new data
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.subscriptions = [];

    this.loadDataBasedOnSource();
  }

  resetData(): void {
    this.pagenumber = 0;
    this.campaignData = [];
    this.hasMoreData = true;
  }

  loadDataBasedOnSource(): void {
    if (this.source === 'work-campaign-base') {
      // Default case - Work Campaign Base
      this.getWorkcampaignBaseData();
    } else if (this.source === 'my-fav') {
      this.getFavCampaign();
    } else if (this.source === 'shared-with-me') {
      this.getSharedWithMe();
    } else if (this.source === 'shared-by-me') {
      this.getSharedByMe();
    } else if (this.source === 'my-campaign-base') {
      this.getuserCampaignList();
    } else if (this.source === 'trash') {
      this.getTrashList();
    } else if (this.source === 'archive') {
      this.getArchiveList();
    }
  }

  updateBreadcrumbData() {
    // Get formatted source name
    const formattedSourceName = this.getFormattedSourceName(this.source);

    this.breadcrumbData = [
      {
        name: 'Home',
        link: '#/work-campaign-base',
      },
      {
        name: formattedSourceName,
        link: `#/${this.source}`,
      },
    ];
  }

  getFormattedSourceName(source: string): string {
    // If source is empty or undefined, return default
    if (!source) {
      return 'Work Campaign Base';
    }

    // Handle specific source values
    switch (source) {
      case 'work-campaign-base':
        return 'Work Campaign Base';
      case 'my-fav':
        return 'My Favorite';
      case 'shared-with-me':
        return 'Shared with me';
      case 'shared-by-me':
        return 'Shared by me';
      case 'my-campaign-base':
        return 'My Campaign Base';
      default:
        // For any other value, convert from kebab-case to Title Case
        return source
          .split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
    }
  }

  onScroll(event: any): void {
    if (this.source == 'work-campaign-base' || this.source == 'my-campaign-base') {
      const element = event.target;
      const atBottom = element.scrollHeight - element.scrollTop <= element.clientHeight + 100;

      if (atBottom && !this.loader && !this.isLoadingMore && this.hasMoreData) {
        this.loadMoreData();
      }
    }
  }

  loadMoreData(): void {
    this.pagenumber++;
    this.isLoadingMore = true;
    this.loadDataBasedOnSource();
  }

  getWorkcampaignBaseData() {
    this.loader = true;
    const subscription = this.campaignService.getWorkBasePaginated(this.pagenumber).subscribe((res: any) => {
      this.loader = false;
      this.isLoadingMore = false;

      if (res.responseCodeJson.code == 200) {
        if (res.list && res.list.length > 0) {
          res.list.forEach((item: any) => this.campaignData.push(item));
        } else {
          // No more data to load
          this.hasMoreData = false;
        }
      } else {
        // Error or no more data
        this.hasMoreData = false;
      }
    });

    // Add this subscription to our tracking array
    this.subscriptions.push(subscription);
  }

  getFavCampaign() {
    this.isLoadingMore = false;

    // Use take(1) to automatically complete after first emission
    const subscription = this.store.select(selectFavoriteCampaigns).subscribe((data: any) => {
      this.loader = false;
      if (data) {
        this.campaignData = data;
      }
    });

    this.subscriptions.push(subscription);
  }

  getSharedWithMe() {
    this.isLoadingMore = false;
    const subscription = this.store.select(selectSharedWithMeCampaigns).subscribe((data: any) => {
      this.loader = false;
      if (data) {
        this.campaignData = data;
      }
    });

    this.subscriptions.push(subscription);
  }

  getSharedByMe() {
    this.isLoadingMore = false;
    const subscription = this.store.select(selectSharedByMeCampaigns).subscribe((data: any) => {
      this.loader = false;
      if (data) {
        this.campaignData = data;
      }
    });

    this.subscriptions.push(subscription);
  }

  getuserCampaignList() {
    this.loader = true;
    const subscription = this.campaignService.getPaginatedmyCampaignList(this.pagenumber).subscribe((res: any) => {
      this.loader = false;
      this.isLoadingMore = false;

      if (res.responseCodeJson.code == 200) {
        if (res.list && res.list.length > 0) {
          this.campaignData = [...this.campaignData, ...res.list];
        } else {
          // No more data to load
          this.hasMoreData = false;
        }
      } else {
        // Error or no more data
        this.hasMoreData = false;
      }
    });

    this.subscriptions.push(subscription);
  }

  getTrashList() {
    this.isLoadingMore = false;
    const subscription = this.store.select(selectTrashCampaigns).subscribe((data: any) => {
      this.loader = false;
      if (data) {
        this.campaignData = data;
      }
    });

    this.subscriptions.push(subscription);
  }
  getArchiveList() {
    this.isLoadingMore = false;
    const subscription = this.store.select(selectArchiveCampaigns).subscribe((data: any) => {
      this.loader = false;
      if (data) {
        this.campaignData = data;
      }
    });

    this.subscriptions.push(subscription);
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

  getTime(dateString: string): string {
    if (dateString) {
      const datePast = new Date(dateString);
      const dateNow = new Date();
      // Adding 5 hours and 30 minutes
      datePast.setUTCHours(datePast.getUTCHours() + 5);
      datePast.setUTCMinutes(datePast.getUTCMinutes() + 30);
      // Calculate the difference in time
      const timeDiff = dateNow.getTime() - datePast.getTime();
      const daysDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hoursDiff = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutesDiff = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      const secondsDiff = Math.floor((timeDiff % (1000 * 60)) / 1000);
      if (daysDiff === 0) {
        if (hoursDiff >= 24) {
          return 'Yesterday';
        } else if (hoursDiff >= 1) {
          return `${hoursDiff === 1 ? '1 Hour' : `${hoursDiff} Hours`} ago`;
        } else if (minutesDiff >= 1) {
          return `${minutesDiff === 1 ? '1 Minute' : `${minutesDiff} Minutes`} ago`;
        } else {
          return `${secondsDiff === 1 ? '1 Second' : `${secondsDiff} Seconds`} ago`;
        }
      } else if (daysDiff === 1) {
        return '1 Day ago';
      } else {
        return `${daysDiff} Days ago`;
      }
    } else {
      return '0 Seconds ago';
    }
  }


  openInNewTab(campaignDetails: any, menu: MatMenu, event: any) {
    localStorage.removeItem('campaignTab')
    const url = this.router.serializeUrl(
      this.router.createUrlTree([`${this.source}/campaign-details/${campaignDetails.campaignId}`])
    );

    window.open(url, '_blank');

    menu.closed.emit();
  }


  addToFavorites(campaignDetails: any, menu: MatMenu, event: any) {
    this.favloader = true;
    event.stopPropagation();
    this.campaignService.addToFav(campaignDetails.campaignId).subscribe((res: any) => {
      this.favloader = false;
      if (res.responseCodeJson.code == 200) {
        menu.closed.emit();
        this.store.dispatch(addToFavorites({ campaignDetails }));
        this.toastNotification.addNotification(
          "Added to Favorites",
          "",
          NotificationEnum.SUCCESS
        );


      } else if (res.responseCodeJson.code == 409) {
        this.toastNotification.addNotification(
          "Campaign already in favourites",
          "",
          NotificationEnum.DANGER
        );


      }

    })

  }

  archive(campaignDetails: any, menu: MatMenu, event: any) {
    this.archiveloader = true;
    event.stopPropagation();
    this.campaignService.addToArchive(campaignDetails.campaignId).subscribe((res: any) => {
      this.archiveloader = false;
      if (res.code == 200) {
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


  trash(campaignDetails: any, menu: MatMenu, event: any) {
    this.trashloader = true;
    event.stopPropagation();
    this.campaignService.addToTrash(campaignDetails.campaignId).subscribe((res: any) => {
      this.trashloader = false;
      if (res.responseCodeJson.code == 200) {
        menu.closed.emit();
        this.store.dispatch(addToTrash({ campaignDetails }));
        this.store.dispatch(deleteCampaign({ source: this.source, campaignDetails }));
        this.campaignData = this.campaignData.filter((item: any) => item.campaignId != campaignDetails.campaignId);
        this.toastNotification.addNotification(
          "Campaign Trashed",
          "",
          NotificationEnum.SUCCESS
        );
      }
    })
  }


  openDeleteAlert(campaignDetails: any, menu: MatMenu, event: any) {
    event.stopPropagation();
    const dialogRef = this.dialog.open(DeleteAlertComponent, {
      backdropClass: 'backdrop-background',
      data: {
        // campaignId: this.campaignId
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.deleteloader = true;
        this.deleteCampaign(campaignDetails, menu, event);


      }
    })


  }

  deleteCampaign(campaignDetails: any, menu: MatMenu, event: any) {
    this.deleteloader = true;

    this.campaignService.deleteCampaign(campaignDetails.campaignId).subscribe((res: any) => {
      this.deleteloader = false;
      if (res.responseCodeJson.code == 200) {
        menu.closed.emit();
        this.store.dispatch(deleteCampaign({ source: this.source, campaignDetails }));
        this.campaignData = this.campaignData.filter((item: any) => item.campaignId != campaignDetails.campaignId);
        this.toastNotification.addNotification(
          "Campaign Deleted",
          "",
          NotificationEnum.DANGER // Note: Fixed the enum value to match your notification types
        );
      }
    });
  }

  createCampaign() {
    this.dialog.open(CreateCampaignComponent, {
      backdropClass: 'backdrop-background',

    })
  }

  UpdateCampaign(campaignDetails: any, menu: MatMenu, event: any) {
   const dialogref =  this.dialog.open(UpdateCampaignComponent, {
      backdropClass: 'backdrop-background',
      data: {
        campaignDetails: campaignDetails
      }
    })

    dialogref.afterClosed().subscribe((result:any) => {
      if (result) {
        let updatedItem = {}
        this.campaignData = this.campaignData.map((item: any) => {
          if (item.campaignId === result.campaignId) {
             updatedItem = {
              ...item,
              campaignName: result.campaignName,
              color: result.color,
              emoji: result.emoji
            };
            
            // Log the updated item to console
            
            
            return updatedItem;
          }
          return item;
        });

        this.store.dispatch(updateCampaign({
                  source: this.source,
                  campaignDetails: updatedItem
                }));



        
      }
    });
    
  }

  openCampaign(campaignDetails: any) {
    if(this.source =='trash'){
      this.toastNotification.addNotification(
        "Trashed",
        "Campaign is trashed , please restore it to view",
        NotificationEnum.DANGER
      );
    } else{
      localStorage.removeItem('campaignTab')
      this.router.navigate([`${this.source}/campaign-details/${campaignDetails.campaignId}`]);


    }


  }

  removeFromFavorites(campaignDetails: any, menu: MatMenu, event: any) {
    this.favloader = true;
    event.stopPropagation();
    this.campaignService.removeFromFav(campaignDetails.campaignId).subscribe((res: any) => {
      this.favloader = false;
      if (res.responseCodeJson.code == 200) {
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

  addToWorkCampaignBase(campaignDetails: any, menu: MatMenu, event: any) {
    this.workCampaignBaseLoader = true;
    event.stopPropagation();
    this.campaignService.addToWorkBase(campaignDetails.campaignId).subscribe((res: any) => {
      this.workCampaignBaseLoader = false;
      if (res.responseCodeJson.code == 200) {
        menu.closed.emit();
        this.store.dispatch(deleteCampaign({ source:'my-campaign-base', campaignDetails }));
        this.store.dispatch(addNewCampaign({ source:'workCampaignbasedata', campaignDetails:  { ...campaignDetails,id:campaignDetails.campaignId }}));
        this.toastNotification.addNotification(
          "Added to Work Campaign Base",
          "",
          NotificationEnum.SUCCESS
        );
      }
    })
  }

  restoreCampaign(campaignDetails: any, menu: MatMenu, event: any) {
    this.restoreloader = true;
    event.stopPropagation();
    this.campaignService.removeFromTrash(campaignDetails.campaignId).subscribe((res: any) => {
      this.restoreloader = false;
      if (res.responseCodeJson.code == 200) {
        menu.closed.emit();
        this.campaignData = this.campaignData.filter((item: any) => item.campaignId != campaignDetails.campaignId);
        this.store.dispatch(loadData());
        this.toastNotification.addNotification(
          "Campaign Restored",
          "",
          NotificationEnum.SUCCESS
        );
      }
    })
  }

  removefrombase(campaignDetails: any, menu: MatMenu, event: any) {
    this.removebaseloader = true;
    event.stopPropagation();
    this.campaignService.removeFromWorkBase(campaignDetails.campaignId).subscribe((res: any) => {
      this.removebaseloader = false;
      if (res.responseCodeJson.code == 200) {
        menu.closed.emit();
        this.store.dispatch(deleteCampaign({ source: this.source, campaignDetails }));
        this.campaignData = this.campaignData.filter((item: any) => item.campaignId != campaignDetails.campaignId);
        this.toastNotification.addNotification(
          "Removed from Work Campaign Base",
          "",
          NotificationEnum.SUCCESS
        );
      }
    })
  }

  removeFromArchive(campaignDetails: any, menu: MatMenu, event: any) {
    this.removearchiveloader = true;
    event.stopPropagation();
    this.campaignService.removeFromArchive(campaignDetails.campaignId).subscribe((res: any) => {
      this.removearchiveloader = false;
      if (res.code == 200) {
        menu.closed.emit();
        this.campaignData = this.campaignData.filter((item: any) => item.campaignId != campaignDetails.campaignId);
        this.toastNotification.addNotification(
          "Campaign Removed from Archive",
          "",
          NotificationEnum.SUCCESS
        );
      }
    })
  }


  // refresh the code for shifting the profile
  shiftProfile() {

    const urlParams = new URLSearchParams(window.location.search);
    const refreshParam = urlParams.get('refresh');

    if (refreshParam === 'true') {

      const currentUrl = window.location.pathname;
      window.history.replaceState({}, document.title, currentUrl);


      window.location.reload();
    }
  }
}
