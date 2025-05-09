import { Component, Input, OnInit } from '@angular/core';
import { DateRange } from '@angular/material/datepicker';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { CampaignService } from 'src/app/service/campaign-service';
import { CommunicationService } from 'src/app/service/communication.service';
import { LayoutService } from 'src/app/service/layout.service';

@Component({
  selector: 'app-warmup-health-check',
  templateUrl: './warmup-health-check.component.html',
  styleUrls: ['./warmup-health-check.component.scss']
})
export class WarmupHealthCheckComponent implements OnInit {
  // this variable supposed to handle loading
  sentrangeLoader: boolean = false;
  replyrangeLoader: boolean = false;
  emailLoader: boolean = true;
  replyLoader: boolean = true;
  arrowImg: boolean = false;
  chart1EmptyState : boolean = false;
  chart2EmptyState : boolean = false;
  @Input() campaignId!: string;

  // dateRangePicker!: IDateRangePicker;
  endpointApi: string = '';

  barChartOptions: any = {
    responsive: true,
    aspectRatio: 2.8,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      X: {
        stacked: true,
        ticks: {
          color: 'rgba(24, 24, 24, 0.4)',
        },
        grid: {
          display: false,
        },
      },
      y: {
        stacked: true,
        ticks: {
          color: 'rgba(24, 24, 24, 0.4)',
        },
        grid: {
          display: false,
          color: '#F9F9F9',
        },
      },
    },
  };
  barChartLabels: any[] = [];
  barChartLabels2: any[] = [];
  barChartType: any = 'bar';
  barChartLegend = false;
  barChartPlugins = [];
  barChartData: any[] = [
    {
      data: [],
      backgroundColor: '#334BFA',
      hoverBackgroundColor: '#334BFA',
      borderRadius: [3, 3, 3, 3],
    },
    {
      data: [],
      backgroundColor: '#7F33FA',
      hoverBackgroundColor: '#7F33FA',
      borderRadius: [3, 3, 3, 3],
    },
    {
      data: [],
      backgroundColor: '#FFCE56',
      hoverBackgroundColor: '#FFCE56',
      borderRadius: [3, 3, 3, 3],
    },
    {
      data: [],
      backgroundColor: '#F3F3F3',
      hoverBackgroundColor: '#F3F3F3',
      borderRadius: [3, 3, 3, 3],
    },
  ];
  barChartData2: any[] = [
    {
      data: [],
      backgroundColor: '#1BD2A4',
      hoverBackgroundColor: '#1BD2A4',
      borderRadius: [3, 3, 3, 3],
    },
    {
      data: [],
      backgroundColor: '#7F33FA',
      hoverBackgroundColor: '#7F33FA',
      borderRadius: [3, 3, 3, 3],
    },
    {
      data: [],
      backgroundColor: '#FFCE56',
      hoverBackgroundColor: '#FFCE56',
      borderRadius: [3, 3, 3, 3],
    },
    {
      data: [],
      backgroundColor: '#F3F3F3',
      hoverBackgroundColor: '#F3F3F3',
      borderRadius: [3, 3, 3, 3],
    }
  ];
  totalEmailLanding = 0;
  totalEmail = 0;
  totalReplyLanding = 0;
  diffMonth: number = 0;
  diffDay: number = 0;
  diffMonth2: number = 0;
  diffDay2: number = 0;
  filterData!: DateRange<Date>;
  dataTable: any[] = [];
  totalReply: any;



  tabLayoutActive: number = 0;

  constructor(
    private campaignService: CampaignService,
    private dialog: MatDialog,
    public layoutService: LayoutService,
    // private CommonCoreService: CommonCoreService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    // private readonly _shepherdService: ShepherdService,
    private communicationService: CommunicationService
  ) {}

  ngOnInit(): void {
    // this.barChartOptions = this.CommonCoreService.dailyVolumeChartOption;
    this.campaignId  = this.activatedRoute.snapshot.params['campaignid'];
    let today = new Date();
    today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
    let startDate = new Date();
    let endDate = today;

    // let campAnalytics = JSON.parse(localStorage.getItem('campAnalytics') || '');
    // let isCampaignPresent = false;

    // campAnalytics.map((obj: any) => {
    //   if(obj.campaignId == this.campaignId){
    //     isCampaignPresent = true;
    //     startDate = new Date(obj.startDate);
    //     endDate = new Date(obj.endDate);
    //     return;
    //   }
    // })

    // if(!isCampaignPresent){
      startDate.setDate(startDate.getDate() - 7);
    // }


    this.filterData = new DateRange(startDate, endDate);
    this.calculatingDiffDay('getCampaignReportInRange', startDate, endDate);
    this.calculatingDiffDay(
      'getCampaignReplyReportInRange',
      startDate,
      endDate
    );


    this.getGraphData('getCampaignReportInRange', startDate, endDate);
    this.getGraphData(
            'getCampaignReplyReportInRange',
            startDate,
            endDate
          );
    
  }

  onTabLayoutClick(index: number): void {
    this.tabLayoutActive = index;
  }

  getGraphData(endpoint: string, startDate: Date, endDate: Date) {
    // converting date & initializing payload
    const convertedEndDate = `${endDate.getFullYear()}-${this.checkTwoDigitNumber(
      endDate.getMonth() + 1
    )}-${this.checkTwoDigitNumber(endDate.getDate())}`;
    const convertedStartDate = `${startDate.getFullYear()}-${this.checkTwoDigitNumber(
      startDate.getMonth() + 1
    )}-${this.checkTwoDigitNumber(startDate.getDate())}`;

    const payload = {
      start: convertedStartDate,
      end: convertedEndDate,
    };

    this.campaignService
      .getCampaignGraph(payload, endpoint,this.campaignId)
      .subscribe((resp) => {
        if (resp.responseCodeJson.code === 200) {
          this.sentrangeLoader=false;
          this.replyrangeLoader=false;
          // sort chart data
          const respDateArray = Object.keys(resp.object);
          respDateArray.sort(
            (a, b) => new Date(a).getTime() - new Date(b).getTime()
          );

          // chart data mapping
          const dateArray = this.getDateArray(startDate, endDate);
          // check which data get loaded
          let months = [
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec',
          ];

          if (endpoint === 'getCampaignReportInRange') {
            this.chart1EmptyState = Object.keys(resp.object).length >= 1

            this.emailLoader = false;
            const storageDataInbox = [];
            const storageDataSpam = [];
            const storageDataCat = [];
            const storageDataToSend = [];
            const labels = [];
            if (dateArray.length - this.diffDay !== 0) {
              dateArray.shift();
            }

            for (const date of dateArray as string[]) {
              const index = respDateArray.findIndex((res) => {
                return res === date;
              });

              const splitted = date.split('-');
              const dateDay = splitted[2];
              const dateMonth = months[+splitted[1] - 1];
              const newDateFormat = `${dateDay}-${dateMonth}`;
              labels.push(newDateFormat);

              if (index !== -1) {
                storageDataInbox.push(resp.object[date]['inbox']);
                storageDataSpam.push(resp.object[date]['spam']);
                storageDataCat.push(resp.object[date]['other']);
                storageDataToSend.push(resp.object[date]['queued']);
              } else {
                storageDataInbox.push('');
                storageDataSpam.push('');
                storageDataCat.push('');
                storageDataToSend.push('');
              }
            }
            this.barChartLabels = labels;
            this.barChartData[0].data = storageDataInbox;
            this.barChartData[1].data = storageDataSpam;
            this.barChartData[2].data = storageDataCat;
            this.barChartData[3].data = storageDataToSend;
            // console.log(storageDataInbox);
            this.totalEmailLanding = storageDataInbox.reduce(
              (curr, cum) => +curr + +cum
            );
             this.totalEmail = storageDataSpam.reduce(
              (curr, cum) => +curr + +cum
            );

            this.totalEmail = this.totalEmail + this.totalEmailLanding + storageDataCat.reduce(
              (curr, cum) => +curr + +cum
            );

          } else {
            this.chart2EmptyState = Object.keys(resp.object).length >= 1
            this.replyLoader = false;
            const storageDataInbox = [];
            const storageDataSpam = [];
            const storageDataCat = [];
            const storageDataToSend = [];
            const labels = [];
            if (dateArray.length - this.diffDay2 !== 0) {
              dateArray.shift();
            }

            for (const date of dateArray as string[]) {
              const index = respDateArray.findIndex((res) => {
                return res === date;
              });

              const splitted = date.split('-');
              const dateDay = splitted[2];
              const dateMonth = months[+splitted[1] - 1];
              const newDateFormat = `${dateDay}-${dateMonth}`;
              labels.push(newDateFormat);

              if (index !== -1) {
                storageDataInbox.push(resp.object[date]['inbox']);
                storageDataSpam.push(resp.object[date]['spam']);
                storageDataCat.push(resp.object[date]['other']);
                storageDataToSend.push(resp.object[date]['queued']);
              } else {
                storageDataInbox.push('');
                storageDataSpam.push('');
                storageDataCat.push('');
                storageDataToSend.push('');
              }
            }
            // console.log(storageDataInbox);
            this.barChartLabels2 = labels;
            this.barChartData2[0].data = storageDataInbox;
            this.barChartData2[1].data = storageDataSpam;
            this.barChartData2[2].data = storageDataCat;
            this.barChartData2[3].data = storageDataToSend;
            this.totalReplyLanding = storageDataInbox.reduce((curr, cum) => {
              if (typeof cum === 'number' && !isNaN(cum)) {
                return curr + cum;
              }
              return curr;
            }, 0); 
            

            // console.log(storageDataInbox)

            this.totalReply = storageDataSpam.reduce((curr, cum) => {
              // Check if cum is a valid number (not undefined, not an empty string, and not NaN)
              if (typeof cum === 'number' && !isNaN(cum)) {
                return curr + cum;
              }
              return curr;
            }, 0); // Initialize curr to 0
            

            this.totalReply = this.totalReply + this.totalReplyLanding + storageDataCat.reduce((curr, cum) => {
              // Check if cum is a valid number (not undefined, not an empty string, and not NaN)
              if (typeof cum === 'number' && !isNaN(cum)) {
                return curr + cum;
              }
              return curr;
            }, 0); // Initialize curr to 0
          }
        }

        // if(!this.emailLoader && !this.replyLoader){
        //   const activetab  =  localStorage.getItem('campaignTab') || ''

        //   const onboardingStatus = JSON.parse(localStorage.getItem('usrCompObj') || '{}').onboarding;
        //   if(onboardingStatus != 1 && (activetab == 'warm-up-health-check' || activetab =='') ){
        //     setTimeout(() => {
        //       this.extractsteps(this.communicationService.wrampUpCheckSteps);
        //     }, 100);
           
        //   }
          
          


        // }

      });
  }

  getDateArray(startDate: Date, endDate: Date) {
    var dateArray = [];
    var currentDate = startDate;
    while (currentDate <= endDate) {
      // console.log(currentDate);
      const date =
        currentDate.getFullYear() +
        '-' +
        this.verifyNumber(Number(currentDate.getMonth()) + 1) +
        '-' +
        this.verifyNumber(currentDate.getDate());
      dateArray.push(date);
      currentDate = new Date(
        currentDate.setDate(Number(currentDate.getDate()) + 1)
      );
    }
    return dateArray;
  }

  dateFormatter(data: string) {
    const date = new Date(data);
    const convertedDate = `
      ${this.verifyNumber(date.getDate())}/
      ${this.verifyNumber(date.getMonth() + 1)}/
      ${date.getFullYear().toString().substring(2, 4)}
    `;
    return convertedDate.replace(/\s/g, '');
  }

  verifyNumber(num: number) {
    if (num <= 9) {
      return '0' + num;
    } else {
      return num;
    }
  }

  onDateChanged(event: any, type: string) {
    // assigning filter date
    const endDate = new Date(event.end);
    const startDate = new Date(event.start);
    this.filterData = new DateRange(startDate, endDate);

    // calculating diff day
    this.calculatingDiffDay(type, startDate, endDate);
    
    // calling api
    this.getGraphData(type, startDate, endDate);
  }

  calculatingDiffDay(type: string, startDate: Date, endDate: Date) {
    var diff = Math.floor(endDate.getTime() - startDate.getTime());
    var day = 1000 * 60 * 60 * 24;
    if (type === 'getCampaignReportInRange') {
      this.sentrangeLoader = true
      this.diffDay = Math.floor(diff / day);
      this.diffMonth = Math.floor(this.diffDay / 31);
    } else {
      this.replyrangeLoader = true
      this.diffDay2 = Math.floor(diff / day);
      this.diffMonth2 = Math.floor(this.diffDay / 31);
    }
  }

  checkTwoDigitNumber(num: number) {
    if (num <= 9) {
      return `0${num}`;
    } else {
      return num;
    }
  }


  arrowRotate(): void {
    this.arrowImg = true;
  }

  // gude tips on functional buttons
  extractsteps(stepslist: any) {
    // Modify the steps to attach to the correct elements
    const modifiedSteps = stepslist.map((step: any) => {
      const elementId = this.getElementIdForStep(step.id); // Custom method to determine the element ID
      const element = document.getElementById(elementId);
      // console.log(element)

      if (element) {
        step.attachTo.element = element;
      }

      return step;
    });

    // this._shepherdService.defaultStepOptions = this.communicationService.defaultStepOptions;
    // this._shepherdService.modal = true;
    // // console.log(modifiedSteps)
    // this._shepherdService.addSteps(modifiedSteps);
    // this.startTour()
  }

  getElementIdForStep(stepId: string): string {
    // Map your step IDs to the corresponding element IDs

    return stepId
  }

  // startTour() {
  //   this._shepherdService.start();
  // }

}
