import { Component, OnDestroy, OnInit, Input, SimpleChanges } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexPlotOptions,
  ApexResponsive,
  ApexXAxis,
  ApexLegend,
  ApexFill,
  ChartType,
} from 'ng-apexcharts';

import { concat, finalize, first, map, subscribeOn, take } from 'rxjs';
import { ChartOptions, ChartDataset } from 'chart.js';
import { DateRange } from '@angular/material/datepicker';
import * as ApexCharts from 'apexcharts';
import { CampaignService } from 'src/app/service/campaign-service';
import { LayoutService } from 'src/app/service/layout.service';
import { ActivatedRoute, Router } from '@angular/router';

export type IChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive[];
  xaxis: ApexXAxis;
  legend: ApexLegend;
  fill: ApexFill;
  colors: string[];
  tooltip: any;
};

export interface IDateRangePicker {
  end: Date;
  start: Date;
}


@Component({
  selector: 'app-provider-graph',
  templateUrl: './provider-graph.component.html',
  styleUrls: ['./provider-graph.component.scss']
})
export class ProviderGraphComponent implements OnInit {

  @Input() providerIndex: number = 0;

  sentLoader: boolean = true;
  replyLoader: boolean = true;
  arrowImg: boolean = false;
  chart1EmptyState: boolean = false;
  chart2EmptyState: boolean = false;
  max1: number = 0;
  max2: number = 0;
 @Input() campaignId!: string;


  // dateRangePicker!: IDateRangePicker;
  endpointApi: string = '';
  // barChartOptionsSent: ChartOptions = {};
  // barChartOptionsReply: ChartOptions = {};

  barChartOptionsSent: ChartOptions = {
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
        // max: this.max1,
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

  barChartOptionsReply: ChartOptions = {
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
        // max: 200,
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

  chartSent: any;
  chartReply: any;

  barChartLabels: any[] = [];
  barChartLabels2: any[] = [];
  barChartType: ChartType = 'bar';
  barChartLegend = false;
  barChartPlugins = [];
  barChartData: ChartDataset[] = [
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


  barChartData2: ChartDataset[] = [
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
  activeTab: number = 0;

  endDate = new Date();
  startDate = new Date(
    this.endDate.getFullYear(),
    this.endDate.getMonth(),
    this.endDate.getDate() - 6
  );

  constructor(
    private campaignService: CampaignService,
    // public treeService: SideMenuTreeService,
    public layoutService: LayoutService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.campaignId  = this.activatedRoute.snapshot.params['campaignid'];
    this.chartSent = new ApexCharts(document.querySelector('#mailSent'), this.barChartOptionsSent);
    // console.log('this.chart sent',this.chartSent)
    this.chartReply = new ApexCharts(document.querySelector('#replySent'), this.barChartOptionsReply);
    this.filterData = new DateRange(this.startDate, this.endDate);
    this.calculatingDiffDay('getCampaignReportInRange', this.startDate, this.endDate);
    this.calculatingDiffDay('getCampaignReplyReportInRange', this.startDate, this.endDate);


  }

  ngOnChanges(changes: SimpleChanges): void {

    this.providerIndex = changes['providerIndex'].currentValue
    let endDate = new Date();

    let startDate = new Date(
      this.endDate.getFullYear(),
      this.endDate.getMonth(),
      this.endDate.getDate() - 7
    );

    const convertedEndDate = `${endDate.getFullYear()}-${this.checkTwoDigitNumber(
      endDate.getMonth() + 1
    )}-${this.checkTwoDigitNumber(endDate.getDate())}`;
    const convertedStartDate = `${startDate.getFullYear()}-${this.checkTwoDigitNumber(
      startDate.getMonth() + 1
    )}-${this.checkTwoDigitNumber(startDate.getDate())}`;

    // console.log(startDate)

    this.findMaxima(convertedStartDate, convertedEndDate)

    switch (this.providerIndex) {
      case 0:
        this.getGraphData('getSentReportGmail', startDate, endDate);
        this.getGraphData('getReplyReportGmail', startDate, endDate);
        // this.layoutService.emailIntegrationStatus
        //   .pipe(first())
        //   .subscribe((data: any) => {
        //     if (data) {
        //       this.layoutService.landingPageLoader.next(
        //         this.treeService.activeCampaign.campaignId
        //       );
        //       this.getGraphData('getSentReportGmail', startDate, endDate);
        //       this.getGraphData('getReplyReportGmail', startDate, endDate);
        //     }
        //   });

        break;

      case 1:

        this.getGraphData('getSentReportOutlook', startDate, endDate);
        this.getGraphData('getReplyReportOutlook', startDate, endDate);

        break;

      case 2:

        this.getGraphData('getSentReportOther', startDate, endDate);
        this.getGraphData('getReplyReportOther', startDate, endDate);

        break;

      default:
        return;
    }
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

    this.calculatingDiffDay(endpoint, startDate, endDate);

    this.campaignService
      .getCampaignGraph(payload, endpoint,this.campaignId)
      .subscribe((resp) => {
        // this.layoutService.landingPageLoader.next('');
        if (resp.responseCodeJson.code === 200) {
          // sort chart data
          const respDateArray = Object.keys(resp.object.mapResponse);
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
            'Dec'
          ];

          if (endpoint === 'getCampaignReportInRange' || endpoint === 'getSentReportGmail' || endpoint === 'getSentReportOutlook' || endpoint === 'getSentReportOther') {

            setTimeout(() => {
              this.chart1EmptyState = Object.keys(resp.object.mapResponse).length >= 1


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
                  storageDataInbox.push(resp.object.mapResponse[date]['inbox']);
                  storageDataSpam.push(resp.object.mapResponse[date]['spam']);
                  storageDataCat.push(resp.object.mapResponse[date]['other']);
                  storageDataToSend.push(resp.object.mapResponse[date]['queued']);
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

              this.sentLoader = false;
            }, 500)

          } else {

            setTimeout(() => {
              this.chart2EmptyState = Object.keys(resp.object.mapResponse).length >= 1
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
                  storageDataInbox.push(resp.object.mapResponse[date]['inbox']);
                  storageDataSpam.push(resp.object.mapResponse[date]['spam']);
                  storageDataCat.push(resp.object.mapResponse[date]['other']);
                  storageDataToSend.push(resp.object.mapResponse[date]['queued']);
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
              this.totalReplyLanding = storageDataInbox.reduce(
                (curr, cum) => +curr + +cum
              );

              this.totalReply = storageDataSpam.reduce(
                (curr, cum) => +curr + +cum
              );

              this.totalReply = this.totalReply + this.totalReplyLanding + storageDataCat.reduce(
                (curr, cum) => +curr + +cum
              );
            }, 500)
          }

        }
      });
  }

  getDateArray(startDate: Date, endDate: Date) {
    var dateArray = [];
    var currentDate = startDate;
    while (currentDate <= endDate) {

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
    this.findMaxima(startDate, endDate)

    switch (this.providerIndex) {
      case 0:
        if (type !== 'getCampaignReportInRange')
          type = 'getSentReportGmail'
        else
          type = 'getReplyReportGmail'
        break;

      case 1:
        if (type !== 'getCampaignReportInRange')
          type = 'getSentReportOutlook'
        else
          type = 'getReplyReportOutlook'
        break;

      case 2:
        if (type !== 'getCampaignReportInRange')
          type = 'getSentReportOther'
        else
          type = 'getReplyReportOther'

        break;

      default:
        return;



    }


    // calling api
    this.getGraphData(type, startDate, endDate);
  }


  calculatingDiffDay(type: string, startDate: Date, endDate: Date) {
    var diff = Math.floor(endDate.getTime() - startDate.getTime());
    var day = 1000 * 60 * 60 * 24;

    if (type === 'getCampaignReportInRange' || type == 'getSentReportOutlook' || type == 'getSentReportOther' || type == 'getSentReportGmail') {
      this.diffDay2 = Math.floor(diff / day);
      this.diffMonth2 = Math.floor(this.diffDay / 31);
    }

    if (type == 'getCampaignReplyReportInRange' || type == 'getReplyReportGmail' || type == 'getReplyReportOutlook' || type == 'getReplyReportOther') {
      this.diffDay = Math.floor(diff / day);
      this.diffMonth = Math.floor(this.diffDay / 31);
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

  findMaxima(startDate: any, endDate: any) {

    let dates = {
      'start': startDate,
      'end': endDate
    }

    const sentData$ = concat(
      this.campaignService.getCampaignGraph(dates, 'getSentReportOther',this.campaignId),
      this.campaignService.getCampaignGraph(dates, 'getSentReportOutlook',this.campaignId),
      this.campaignService.getCampaignGraph(dates, 'getSentReportGmail',this.campaignId)
    )
      .subscribe((resp: any) => {


        if (resp.responseCodeJson.code == 200 && resp.object.maxValue >= this.max1) {
          this.max1 = resp.object.maxValue;
          this.barChartOptionsSent.scales = {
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
              max: this.max1,
              ticks: {
                color: 'rgba(24, 24, 24, 0.4)',
              },
              grid: {
                display: false,
                color: '#F9F9F9',
              },
            }


          }

          // this.chartSent = new ApexCharts(document.querySelector('#mailSent'), this.barChartOptionsSent).render();

        }

      })



    const replyData$ = concat(
      this.campaignService.getCampaignGraph(dates, 'getReplyReportOther',this.campaignId),
      this.campaignService.getCampaignGraph(dates, 'getReplyReportOutlook',this.campaignId),
      this.campaignService.getCampaignGraph(dates, 'getReplyReportGmail',this.campaignId)
    )
      .subscribe((resp) => {
        if (resp?.object.maxValue > this.max2) {
          this.max2 = resp.object.maxValue

          this.barChartOptionsReply.scales = {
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
              max: this.max2,
              ticks: {
                color: 'rgba(24, 24, 24, 0.4)',
              },
              grid: {
                display: false,
                color: '#F9F9F9',
              },
            },
          }
          // this.chartReply.render()
        }

      })


  }



}
