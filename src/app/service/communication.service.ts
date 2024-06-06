import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommunicationService {

  private buttonClickSubject = new Subject<any>();
  buttonClick$ = this.buttonClickSubject.asObservable();

  private callSidebarOptionsSubject = new Subject<any>()
  callSidebarOptions$ = this.callSidebarOptionsSubject.asObservable()

  triggerButtonClick(data: any) {
    this.buttonClickSubject.next(data);
  }

  CallingProgressbar(data:any){
    this.callSidebarOptionsSubject.next(data)
  }
}
