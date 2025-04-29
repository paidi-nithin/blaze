import { EventEmitter, Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommunicationService {

  private buttonClickSubject = new Subject<any>();
  buttonClick$ = this.buttonClickSubject.asObservable();

  private callSidebarOptionsSubject = new Subject<any>()
  callSidebarOptions$ = this.callSidebarOptionsSubject.asObservable()

  private setColDefsObject = new Subject<any>()
  callcoldefs$=this.setColDefsObject.asObservable()

  private setrowDefsObject = new Subject<any>()
  callrowdefs$=this.setrowDefsObject.asObservable()

  private excelSubject = new Subject<any>()
  callExcelSheet$=this.excelSubject.asObservable()

  private csvSubject = new Subject<any>()
  callcsvSheet$=this.csvSubject.asObservable()

  private retiveapicallSubject =new Subject<any>()
  callRetriveAllDasboarddata$ = this.retiveapicallSubject.asObservable()

  private aggridSkeletonLoader =new Subject<any>()
  callaggridSkeletonLoader$ = this.aggridSkeletonLoader.asObservable()

  private calllDataFromSidebarsubject =new Subject<any>()
  calllDataFromSidebarObservable$ = this.calllDataFromSidebarsubject.asObservable()


  private callSidebarDataSubject =new Subject<any>()
  callSidebarDataSubjectObservable$ = this.callSidebarDataSubject.asObservable()

  


  setcoldefsList(profiles: any[]) {
    this.setColDefsObject.next(profiles);
  }

  setrowsList(data:any){
    this.setrowDefsObject.next(data)
  }

  triggerButtonClick(data: any) {
    this.buttonClickSubject.next(data);
  }

  CallingProgressbar(data:any){
    this.callSidebarOptionsSubject.next(data)
  }

  callTheExcel(status:any){
    this.excelSubject.next(status)
  }

  callCsv(status:any){
    this.csvSubject.next(status)
  }

  callRetriveDashBoardData(status:any){
    this.retiveapicallSubject.next(status)
  }

  setAggridSkeletonLoader(status:any){
    console.log(status)
  this.aggridSkeletonLoader.next(status)

  }

callingdataFromSidebar(status:any){
    this.calllDataFromSidebarsubject.next(status)
}

callLocalSorageData(status:any){
  this.callSidebarDataSubject.next(status)
}




  


}
