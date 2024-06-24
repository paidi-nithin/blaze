import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class LaunchService {

  constructor(private httpClient: HttpClient) { }


  saveSettings(payload: any): Observable<any> {
    return this.httpClient.post(`${environment.coreBackendUrl}/settings/save`, payload);
  }

  retriveSettings(id:any):Observable<any>{
    return this.httpClient.get(`${environment.coreBackendUrl}/settings/retrieve?jobId=${id}`);
  }


  Saveprofiles(id:any,payload:any,endApiPoint:any):Observable<any>{
    return this.httpClient.post(`${environment.coreBackendUrl}/data/${endApiPoint}?jobId=${id}`, payload)
  }

  extractprofiles(id:any,endApiPoint:any){
    return this.httpClient.get(`${environment.coreBackendUrl}/data/${endApiPoint}?jobId=${id}`)
  }
}
