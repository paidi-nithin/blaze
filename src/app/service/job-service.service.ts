import { HttpHeaders, HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class JobService {

  constructor(private httpClient: HttpClient) { }

  createJobScrapper(submittingobj:any): Observable<any> {
    return this.httpClient.post(`${environment.coreBackendUrl}/job/create`, submittingobj);
  }

  deleteJob(jobId:any): Observable<any> {
    return this.httpClient.post(`${environment.coreBackendUrl}/job/delete?jobId=${jobId}`,{});
  }

  retriveAllJobs(type:any) : Observable<any>{
    return this.httpClient.get(`${environment.coreBackendUrl}/job/retrieve/Jobs?type=${type}`);
  }

  retriveJobsByPagination(pageno:any,type:any):Observable<any>{
    return this.httpClient.get(`${environment.coreBackendUrl}/job/retrieve/Pagination?page=${pageno}&type=${type}`)
  }

  retriveJobsbyId(id:any) : Observable<any>{
    return this.httpClient.get(`${environment.coreBackendUrl}/job/retrieveById?jobId=${id}`);
  }

  changeTitle(id:any,tittle:any):Observable<any>{
    return this.httpClient.get(`${environment.coreBackendUrl}/job/changeTitle?jobId=${id}&jobTitle=${tittle}`)
  }

  storeStep(id:any,step:any){
    return this.httpClient.post(`${environment.coreBackendUrl}/job/updateStep?jobId=${id}&step=${step}`,{});

  }
  searchScraper(scraperTittle:any){
    return this.httpClient.get(`${environment.coreBackendUrl}/search/jobs?jobTitle=${scraperTittle}`)
 
  }


 
}
