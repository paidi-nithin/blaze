import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class SheetService {
  token = JSON.parse(localStorage.getItem('usrCompObj') || '{}')?.token;
    
    customHeader = {
        headers: new HttpHeaders().set(
        'Authorization',
        'Bearer ' +
        this.token,
    )};

  constructor(private httpClient: HttpClient) { }





  retriveColumns(id:any){
    return this.httpClient.get(`${environment.coreBackendUrl}/sheet/retrieveColumns?sheetId=${id} `,this.customHeader);
  }

  selectcolumns(index:any,id:any){
    return this.httpClient.get(`${environment.coreBackendUrl}/sheet/prepareJson?sheetId=${id}&columnIndex=${index} `,this.customHeader);
  }
  saveProfiles(payload:any,id:any){
    return this.httpClient.post(`${environment.coreBackendUrl}/data/saveProfiles?jobId=${id}`,payload,this.customHeader);
  }

  retrieveProfiles(profiles: any,endpoint:any): Observable<any> {
    return this.httpClient.post(`${environment.coreBackendUrl}/data/${endpoint}`, profiles, this.customHeader);
  }

  saveUrl(payload:any){
    return this.httpClient.post(`${environment.coreBackendUrl}/sheet/save`,payload,{});


  }

  retriveUrl(id:any){
    return this.httpClient.get(`${environment.coreBackendUrl}/sheet/retrieveUrl?jobId=${id}`);
  }
  



  
}
