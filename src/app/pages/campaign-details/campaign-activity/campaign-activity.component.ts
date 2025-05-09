import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CampaignService } from 'src/app/service/campaign-service';

@Component({
  selector: 'app-campaign-activity',
  templateUrl: './campaign-activity.component.html',
  styleUrls: ['./campaign-activity.component.scss']
})
export class CampaignActivityComponent {
   @Input() campaignId!: string;
   
  @Output() changeToDatabaseTab = new EventEmitter<boolean>(false);


  loader: boolean = true;
  activityItem: any[] = []
  campId: any = '';
  shortName: string = '';
  subShortName: string = '';
  page: number = 0;
  // csvDetail!: IcsvFileDetail;

  constructor(
    private campaignService: CampaignService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    
    this.campId = this.campaignId

   

    this.getActivtyList();

  }

    // Add this method to refresh activity data
    refreshActivityData() {
      this.page = 0; // Reset page counter
      this.activityItem = []; // Clear existing items
      this.loader = true;
      this.getActivtyList(); // Fetch fresh data
    }


  getActivtyList() {
    this.campaignService.getActivty(this.campId, this.page++).subscribe((resp: any) => {
      this.loader = false
      if (resp.responseCodeJson.code === 200) {
        this.activityItem = resp.list;

        this.activityItem.forEach((element: any) => {

          if (element.activityType !== 1) {
            if (element.lastName !== null) {
              this.shortName = element.firstName[0] + element.lastName[0]
              this.subShortName = this.shortName[0]
            } else {
              this.shortName = element.firstName[0] + element.firstName[1]
              this.subShortName = this.shortName[0]
            }
          }
        });
        this.campaignService.activityBadgeCount(this.campId);
      }
    })
  }


  getActivity(activity: number) {
    switch (activity) {
      case 1:
        return {
          style: 'small',
          icon: '',
          title: ''
        }
      case 2:
        return {
          style: 'success',
          icon: '#success',
          title: 'Campaign started successfully'
        }
        break;
      case 3:
        return {
          style: 'warning',
          icon: '#pause',
          title: 'Campaign paused'
        }
        break;
      case 4:
        return {
          style: 'danger',
          icon: '#alert',
          title: 'Integration error'
        }
        break;
      case 5:
        return {
          style: 'danger',
          icon: '#stopped',
          title: 'Campaign stopped'
        }
        break;

      case 6:
        return {
          style: 'success',
          icon: '#add-to-favorite',
          title: 'Campaign added to Favourite'
        }
        break;


      case 7:
        return {
          style: 'danger',
          icon: '#remove-favorite',
          title: 'Campaign removed from Favourite'
        }
        break;

      case 8:
        return {
          style: 'success',
          icon: '#add-to-favorite',
          title: 'Successfully Integrated'
        }
        break;


      default:
        return {
          style: '',
          icon: '',
          title: ''
        }
        break;
    }
  }

  

  getTime(dateString: string) {
    const date = new Date(dateString)
    return this.verifyNumberDigit(date.getHours()) + ':' + this.verifyNumberDigit(date.getMinutes())
  }

  verifyNumberDigit(num: number) {
    if (num <= 9) {
      return '0' + num
    } else {
      return num
    }
  }

  onScroll(){
    this.campaignService.getActivty(this.campId, this.page++).subscribe((resp: any) => {
      this.loader = false
      if (resp.responseCodeJson.code === 200) {
        this.activityItem.push(...resp.list);

        this.activityItem.forEach((element: any) => {

          if (element.activityType !== 1) {
            if (element.lastName !== null) {
              this.shortName = element.firstName[0] + element.lastName[0]
              this.subShortName = this.shortName[0]
            } else {
              this.shortName = element.firstName[0] + element.firstName[1]
              this.subShortName = this.shortName[0]
            }
          }
        });
        // this.campaignService.activityBadgeCount(this.campId);
      }
    })
  }

}
