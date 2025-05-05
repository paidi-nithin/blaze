import { Component, Input, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { CampaignService } from 'src/app/service/campaign-service';
import { CommunicationService } from 'src/app/service/communication.service';
import { LayoutService } from 'src/app/service/layout.service';

export interface IStatusData {
  label: string;
  errors: number;
  warning: number;
  passed: number;
  host: string;
  data: any[];
}


@Component({
  selector: 'app-domain-health-check',
  templateUrl: './domain-health-check.component.html',
  styleUrls: ['./domain-health-check.component.scss']
})


export class DomainHealthCheckComponent implements OnInit {
 // this variable supposed to handle loading
 statusLoader: boolean = true;
 @Input() campaignId: any;
 @Input() integrationData: any;
 @Input() campaignDetails: any;

 // this variable supposed to handle some data
 activeEmail!: string;
 emailStatus: any[] = [];
 selectedStatus!: IStatusData;
 dataSource = new MatTableDataSource<any>();
 dataSourceMobileLayout: any[] = [];
 column1: string[] = ['status', 'host', 'result', 'warning'];
 column2: string[] = ['status', 'host', 'target', 'warning'];
 columnDmarc: string[] = ['status', 'host', 'txt', 'warning'];
 columnSpf: string[] = ['status', 'record', 'domains', 'warning'];
 Blacklist: string[] = ['status', 'engine', 'reference', 'warning'];
 columnEmailStatus: string[] = ['status', 'field', 'value', 'warning']

 hidedColumn: string[] = [];
 isDomainInfoPresent: boolean = false;
 domainDate: string = "";
 isParkDomainPresent: string = "";
 isSSLInfoPresent: string = "";


 mailServerObj: any;
 dnsObject: any;
 dmarcObj: any;
 mxRecordObj: any;
 recordOfMailServer: string[] = [];
 domainsOfMailServer: string[] = [];
 mailServerResponseData: string[] = [];

 //for email status
 smtpObj: any;
 errorCount: number = 0;
 successCount: number = 0;
 //httpTracker
 hostContactedArray: [] = [];

 constructor(
   private campaignService: CampaignService,
   public layoutService: LayoutService,
   private route: ActivatedRoute,
   private dialog: MatDialog,
   private communicationService: CommunicationService,
  //  private readonly _shepherdService: ShepherdService,
 ) { }

 ngOnInit(): void {



   // this.activeEmail = this.layoutService.domainName.value;

   this.getDomainName()
  //  this.layoutService.emailIntegrationStatus
  //    .pipe(first())
  //    .subscribe((data) => {
  //      if (data) {
  //        // this.getCampaignStatus();
  //        // this.getDomainInfoStatus();
  //      }
  //    });

   //  console.log(this.emailStatus);

 }

 getDomainName(){
  //  this.campaignService.checkEmailIntegration().subscribe((resp:any) => {
     this.statusLoader = true
    //  if (resp.responseCodeJson.message === 'user integration found') {
       const domainName = this.integrationData.UserEmail.split('@')[1];
       this.activeEmail = domainName
       this.getCampaignStatus();
       this.getDomainInfoStatus();

    //  }
  //  });
 }

 getDomainInfoStatus() {
   this.campaignService.getDomianInfo(this.activeEmail).subscribe((resp: any) => {

    
     if (
       resp.sslInfo.responseCodeJson.code === 200 &&
       resp.parkedDomain.responseCodeJson.code === 200 &&
       resp.domainAge.responseCodeJson.code === 200
     ) {
       this.isParkDomainPresent = resp.parkedDomain.object == "true" ? "Yes" : "No";
       this.isSSLInfoPresent = resp.sslInfo.object === "true" ? "Yes" : "No";
 
       if (!resp.domainAge.object) {
         this.domainDate = "Not found";
       } else {
         const monthNames = ["January", "February", "March", "April", "May", "June",
           "July", "August", "September", "October", "November", "December"];
 
         let originDate = new Date(resp.domainAge.object);
         let todayDate = new Date();
         let yearDifference = (todayDate.getFullYear() - originDate.getFullYear());
 
         if (yearDifference >= 1) {
           this.domainDate = yearDifference + (yearDifference === 1 ? " year" : " years");
         } else {
           let originDateInEpoch: number = Date.parse(originDate + "");
           this.domainDate = this.calculateDateDifference(resp.domainAge.object);
         }
         
       }
 
       this.isDomainInfoPresent = true;
     }
   })
 }
 

 // getDateDifference(date: number): string {

 //   if(date == 0){
 //     return ""
 //   }

 //   let todayDate = new Date();
 //   let sentOnDate = new Date(date);

 //   let differenceInSeconds = (todayDate.getTime() - sentOnDate.getTime())/1000;

 //   if(differenceInSeconds < 59){
 //     return  "today"
 //   }

 //   let diffrenceinMinutes = (differenceInSeconds / 60);

 //   if(diffrenceinMinutes < 59){
 //     return  Math.round(diffrenceinMinutes)+" minutes ago"
 //   }

 //   let differenceInHours = diffrenceinMinutes/60;

 //   if(differenceInHours < 24){
 //     return  Math.round(differenceInHours)+" hours ago"
 //   }


 //   let differenceInDays = Math.floor(differenceInSeconds / (1000 * 3600 * 24));

 //   if (differenceInDays === 0) {
 //     return "Today"
 //   } 

 //   return Math.round(differenceInDays)+" days ago";
 // }

 calculateDateDifference(inputDate: any) {
   const startDate = new Date(inputDate);
   const currentDate = new Date();
   let result = '';

   const timeDiff = Math.abs(currentDate.getTime() - startDate.getTime());
   const diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));

   if (diffDays >= 365) {
     const years = Math.floor(diffDays / 365);
     result = `${years} year${years > 1 ? 's' : ''}`;
   } else if (diffDays >= 30) {
     const months = Math.floor(diffDays / 30);
     result = `${months} month${months > 1 ? 's' : ''}`;
   } else {
     result = `${diffDays} day${diffDays > 1 ? 's' : ''}`;
   }

   return result;
 }

 // }

 getCampaignStatus() {

   this.campaignService.getMailServerStatus(this.activeEmail).subscribe((resp) => {
     if (resp.responseCodeJson.code === 200) {
       this.mailServerObj = resp
       this.getTableData();
     }
   });


   this.campaignService.getDnsStatus(this.activeEmail).subscribe((resp) => {
     if (resp.responseCodeJson.code == 200) {
       this.dnsObject = resp.object;
       this.getTableData();
     }
   })


   this.campaignService.getDmarcStatus(this.activeEmail).subscribe((resp) => {
     if (resp.responseCodeJson.code == 200) {
       this.dmarcObj = resp.object;
     }
   })



   this.campaignService.getMXRecordStatus(this.activeEmail).subscribe((resp) => {
     if (resp.responseCodeJson.code == 200) {
       this.mxRecordObj = resp.object;
     
     }
   })


   this.campaignService.getSmtpRecord(this.campaignId).subscribe((resp) => {

     if (resp.responseCodeJson.code == 200) {
       this.smtpObj = JSON.parse(resp.object.response);
       this.smtpObj = resp.object;
       this.errorCount = resp.object.errorCount;
       this.successCount = resp.object.successCount;
     }
   })

   this.campaignService.getEmailStatus(this.activeEmail).subscribe((resp) => {

     if (
       resp.mailServer.responseCodeJson.code === 200 &&
       resp.dns.responseCodeJson.code === 200 &&
       resp.dmarc.responseCodeJson.code === 200 &&
       resp.mxRecords.responseCodeJson.code === 200 &&
       resp.httpTracker.responseCodeJson.code === 200 &&
       resp.blacklist.responseCodeJson.code === 200
     ) {
       const problem: any[] = [
         ...this.jsonParse(resp.dns.object) || '',
         ...this.jsonParse(resp.dmarc.object) || '',
         ...this.jsonParse(resp.mxRecords.object) || '',
         ...this.jsonParse(JSON.stringify(resp.httpTracker.object)) || '',
         ...this.jsonParse(resp.blacklist.object) || '',

       ];
       const dns: any[] = this.jsonParse(resp.dns.object);
       const dmarc: any[] = this.jsonParse(resp.dmarc.object);
       const mxRecords: any[] = this.jsonParse(resp.mxRecords.object);
       const httpTracker: any[] = this.jsonParse(resp.httpTracker.object);
       const blacklist: any[] = this.jsonParse(resp.blacklist.object);

       this.statusLoader = false;
       this.emailStatus = [
         this.campaignStatusMapping(this.mailServerObj || [], 'SPF'),

         this.campaignStatusMapping(this.dnsObject || [], 'DNS'),

         this.campaignStatusMapping(this.dmarcObj || [], 'DMARC'),

         this.campaignStatusMapping(this.mxRecordObj || [], 'MX Records'),
         this.campaignStatusMapping(httpTracker || [], 'Http Tracker'),
         this.campaignStatusMapping(blacklist || [], 'Blacklist'),
         this.campaignStatusMapping(this.smtpObj || [], 'Email Status')
       ];



       this.emailStatus = this.emailStatus.map(item => {
         let id = `${item.label}-warning-trigger`;

         if (item.warning > 0 && item.errors > 0) {
           id = `${item.label}-warning-trigger`;
         } else if (item.warning > 0) {
           id = `${item.label}-warning-trigger`;
         } else if (item.errors > 0) {
           id = `${item.label}-warning-trigger`;
         }

         


         return {
           ...item,
           id
         };
       });

       // console.log('final iteration list',this.emailStatus)
       const onboardingStatus = JSON.parse(localStorage.getItem('usrCompObj') || '{}').onboarding;
        const activetab  =  localStorage.getItem('campaignTab') || ''
       if(onboardingStatus != 1 && activetab == 'domain-health-check'){
         setTimeout(() => {
           this.extractSteps();
         }, 100);
        
       }

       
      



       this.selectedStatus = this.emailStatus[0];
       this.getTableData();
     }
   });
 }
 

 campaignStatusMapping(statusData: any, label: string) {
   let statusResult: any;
   let failed: any[] = [];
   let warning: any[] = [];
   let passed: any[] = [];

   if (label === 'Problems') {
     const blacklistData = statusData[0];
     Object.keys(blacklistData).forEach((key) => {
       if (key == "sbl.spamhaus.org" || key == "rbl.megarbl.net") {
         return;
       }
       if (blacklistData[key] === 'OK') {
         passed.push({
           img: 'pending',
           host: key,
           result: blacklistData[key],
         });
       } else {
         failed.push({
           img: 'errors',
           host: key,
           result: blacklistData[key],
         });
       }
     });


   }




   if (label === 'SPF') {

     if (statusData.object !== undefined) {
       const jsonString = statusData.object
         .replace('{response=', '{"response":')
         .replace(/, type=(\d+), message=(.*)}/, ',"type":$1,"message":"$2"}');

       const parsedObject = JSON.parse(jsonString.replace(/'/g, '"'));


       let responseData = parsedObject;
       this.mailServerResponseData = responseData;




       Object.keys(responseData).forEach((key) => {

         let jsonData = responseData;
         // console.log('statusData',statusData)

         let recordData = this.recordOfMailServer.push(responseData[key].record);

         let domainsData = this.domainsOfMailServer.push(responseData[key].domains)



         const pendingData = {
           img: 'warning',
           record: jsonData.response ? jsonData.response[0].record : jsonData[0].record,
           domains: jsonData.response ? jsonData.response[0].domains[0] : jsonData[0].domains[0],
       };
       
         warning.push(pendingData)
         if (statusData.type == 1) {
           const pendingData = {
             img: 'errors',
             record: jsonData.response[0].record,
             domains: jsonData.response[0].domains[0],
           }
           failed.push(pendingData);
         }
         if (statusData.type == 2) {
           const pendingData = {
             img: 'errors',
             record: jsonData.response[0].record,
             domains: jsonData.response[0].domains[0],

           }
           passed.push(pendingData);

         }


       })






       let str = '';
       let mailServerArray = Object.keys(statusData);



       mailServerArray.forEach((key) => {

         if (key == 'message' && statusData.type == 0) {
           str = statusData[key];

           const pendingData = {
             str,
             img: 'pending',

           }
         }
         else if (key == 'message' && statusData.type == 1) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'errors',
             record: this.recordOfMailServer,
             domains: this.domainsOfMailServer,

           }
           failed.push(pendingData);
         }
         if (key == 'message' && statusData.type == 2) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'pending',
             record: this.recordOfMailServer,
             domains: this.domainsOfMailServer
           }

           passed.push(pendingData);
         }



       })
     }
   }




   if (label === 'DNS') {

     if (statusData.response !== undefined && statusData.response != 'null') {
       let dnsData = JSON.parse(statusData.response);
       Object.keys(dnsData).forEach((key) => {

         if (statusData.type == 0) {
           const pendingData = {
             img: 'pending',
             host: dnsData[key].host,
             target: dnsData[key].target
           }
           warning.push(pendingData);
         }
         if (statusData.type == 1) {
           const pendingData = {
             img: 'errors',
             host: dnsData[key].host,
             target: dnsData[key].target
           }
           failed.push(pendingData);
         }
         if (statusData.type == 2) {
           const pendingData = {
             img: 'pending',
             host: dnsData[key].host,
             target: dnsData[key].target
           }
           passed.push(pendingData);
         }

       })


       //for displaying dns message
       let str = '';
       let dnsArray = Object.keys(statusData);
       dnsArray.forEach((key) => {
         if (key == 'message' && statusData.type == 0) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'pending'
           }
         }
         else if (key == 'message' && statusData.type == 1) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'errors'
           }
         }
         if (key == 'message' && statusData.type == 2) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'pending'
           }
         }



       })
     }
   }

   if (label === 'DMARC') {

     if (statusData.response != 'null' && statusData.response !== undefined) {
       var dmarcResponseData = JSON.parse(statusData.response);




       Object.keys(dmarcResponseData).forEach((key) => {

         if (statusData.type == 0) {
           const pendingData = {
             img: 'pending',
             host: dmarcResponseData[key].host,
             txt: dmarcResponseData[key].txt
           }
           warning.push(pendingData);
         }

         if (statusData.type == 1) {
           const pendingData = {
             img: 'errors',
             host: dmarcResponseData[key].host,
             txt: dmarcResponseData[key].txt
           }
           failed.push(pendingData);
         }

         if (statusData.type == 2) {
           const pendingData = {
             img: 'pending',
             host: dmarcResponseData[key].host,
             txt: dmarcResponseData[key].txt
           }
           passed.push(pendingData);
         }

       }

       )

       let str = '';
       let dmarcArray = Object.keys(statusData);

       dmarcArray.forEach((key) => {
         if (key == 'message' && statusData.type == 0) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'pending'
           }
         }
         else if (key == 'message' && statusData.type == 1) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'errors'
           }
         }
         if (key == 'message' && statusData.type == 2) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'pending'
           }
         }



       })
     }
   }

   if (label === 'MX Records') {
     let mxRecordResponseData = JSON.parse(statusData.response);
     if (statusData.response !== undefined && statusData.response != 'null') {
       Object.keys(mxRecordResponseData).forEach((key) => {

         if (statusData.type == 0) {
           const pendingData = {
             img: 'pending',
             host: mxRecordResponseData[key].host,
             target: mxRecordResponseData[key].target
           }
           warning.push(pendingData);
         }

         if (statusData.type == 1) {
           const pendingData = {
             img: 'errors',
             host: mxRecordResponseData[key].host,
             target: mxRecordResponseData[key].target
           }
           failed.push(pendingData);
         }

         if (statusData.type == 2) {
           const pendingData = {
             img: 'pending',
             host: mxRecordResponseData[key].host,
             target: mxRecordResponseData[key].target
           }
           passed.push(pendingData);
         }

       })


       let str = '';
       let mxRecordArray = Object.keys(statusData);

       mxRecordArray.forEach((key) => {
         if (key == 'message' && statusData.type == 0) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'pending'
           }
         }
         else if (key == 'message' && statusData.type == 1) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'errors'
           }
         }
         if (key == 'message' && statusData.type == 2) {
           str = statusData[key];
           const pendingData = {
             str,
             img: 'pending',

           }
         }



       })
     }
   }

   if (label === 'Email Status') {
     let emailStatusResponseData = JSON.parse(statusData.response);

     let str = '';
     let emailStatusField: any = '';
     let emailStatusValue: any = '';
     for (const key in emailStatusResponseData) {
       const value = emailStatusResponseData[key];
       str += `${key.padEnd(25)} : ${value}\n`;
       emailStatusField = key.padEnd(25);
       emailStatusValue = value;
       const pendingData = {
         img: 'pending',
         field: emailStatusField,
         value: emailStatusValue
       }
       passed.push(pendingData);
     }


   }




   if (label === 'Http Tracker') { 

     let statusDataArray = Object.keys(statusData);

     if (statusData.length != 0) {
       // console.log("status data",statusData)
       let hostContactedArray = statusData.data ? statusData.data.hosts_contacted : statusData;
       hostContactedArray.forEach((data: any) => {
         let str = "";
         for (const property in data) {
           str += data[property]
         }
         const pendingData = {
           str,
           img: 'pending',
         }
         passed.push(pendingData);
       })
     }

   }
   else {
     // passed data
     if (statusData?.length >= 1) {
       statusData.forEach((data: any) => {
         const pendingData = {
           ...data,
           img: 'pending',
         };
         passed.push(pendingData);
       });
     }
   }

   statusResult = {


     recordFound: statusData.message == undefined ? "0 warning" : statusData.message,

     label: label,
     errors: failed?.length || 0,
     warning: warning?.length || 0,
     passed: passed?.length || 0,
     host: '',
     data: [...(failed || []), ...(warning || []), ...(passed || [])],

   };

   return statusResult;
 }

 redirectLinkOnTable(link: string) {
   window.open(link, '_blank');
 }

 jsonParse(json: any) {
   // console.log('json in jsonParse: ',json);
   if (json != 'No Http records found') {
     if (typeof json === 'string') {
       // return JSON.parse(json.replace(/\\/g, ''));



       return JSON.parse(json);

     } else {
       return [];
     }
   }

 }

 onSelectWidget(status: IStatusData) {
   this.selectedStatus = status;
   // console.log('selectedStatus in onSelectWidget: ',this.selectedStatus);
   this.getTableData();
 }



 getTableData() {
   const activeData = this.emailStatus.find((data) => {
     // console.log('emailStatusData in tableData',data)
     return data.label === this.selectedStatus.label;
   });
   this.dataSource = activeData?.data || [];
   // console.log('dataSource data is ',this.dataSource)
   this.dataSourceMobileLayout = activeData?.data;
 }

 getCategory(name: string) {
   return name.replace(/ .*/, '');
 }

 columnVisibility(columnName: string) {
   const isColumnHided = this.hidedColumn.find((data) => {
     return data === columnName;
   });
   return isColumnHided;
 }

 onHideColumn(columnName: string, value: any) {
   const isChecked = value;
   if (isChecked) {
     this.hidedColumn = this.hidedColumn.filter((data: string) => {
       return data !== columnName;
     });
   } else {
     this.hidedColumn.push(columnName);
   }
 }

 get getFilteredColumn(): string[] {
   const filteredColumn = this.column1.filter((data: string) => {
     return !this.hidedColumn.includes(data);
   });
   return filteredColumn;
 }

 filterTableHeader(label: string) {
   return label.replace(/_/g, ' ');
 }

 // triggering the guides to show the warning and errors


 extractSteps() {
   // Modify the steps to attach to the correct elements
  //  const modifiedSteps = this.communicationService.domainHealthCheckupSteps.map((step: any) => {
  //    // Find the corresponding record in emailStatus
  //    const record = this.emailStatus.find((eachRecord: any) => eachRecord.id === step.id);

  //    if (record) {
  //      // Dynamically modify the step title based on the warnings and errors
  //      if (record.warning > 0 && record.errors > 0) {
  //        step.title = `${record.label} - Warnings & Errors`;
  //        step.text = `Your domain has both warnings and errors for ${record.label}. Please review and address these issues.`;
  //      } else if (record.warning > 0) {
  //        step.title = `${record.label} - Warnings`;
  //        step.text = `Your domain has warnings for ${record.label}. Please review and address these warnings to avoid potential issues.`;
  //      } else if (record.errors > 0) {
  //        step.title = `${record.label} - Errors`;
  //        step.text = `Your domain has errors for ${record.label}. These errors need to be resolved for proper functionality.`;
  //      } else {
  //        step.title = `${record.label} - All Clear`;
  //        step.text = `No issues detected for ${record.label}. Everything seems to be configured correctly.`;
  //      }
  //    }

  //    // Find the element to attach the step to
  //    const elementId = this.getElementIdForStep(step.id); // Custom method to determine the element ID
  //    const element = document.getElementById(elementId);
  //    if (element) {
  //      step.attachTo.element = element;
  //    }

  //    return step;
  //  });

  //  this._shepherdService.defaultStepOptions = this.communicationService.defaultStepOptions;
  //  this._shepherdService.modal = true;
  //  this._shepherdService.addSteps(modifiedSteps);
   this.startTour();
 }



 getElementIdForStep(stepId: string): string {
   return stepId
 }

 startTour() {
  //  this._shepherdService.start();

 }


}
