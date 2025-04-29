import { HttpHeaders, HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { environment } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class CampaignService {

  constructor(private httpClient: HttpClient) { }

  




  getWorkCampaignBase(): Observable<any> {
    return this.httpClient.get(
      environment.coreBackendUrl + '/workBase/getAll'
    );
  }

  getSharedWithMe(): Observable<any> {
    return this.httpClient.get(
      environment.coreBackendUrl + '/share/sharedWithMe'
    );
  }

  getSharedByMe(): Observable<any> {
    return this.httpClient.get(
      environment.coreBackendUrl + '/share/sharedByMe'
    );
  }

  getFavCampaign(): Observable<any> {
    return this.httpClient.get(
      environment.coreBackendUrl + '/favourite/getFavOfUser'
    );
  }

  getArchivedCampaign(): Observable<any> {
    return this.httpClient.get(
      environment.coreBackendUrl + '/archive/getAllArchive'
    );
  }

  gettrashCampaign(): Observable<any> {
    return this.httpClient.get(
      environment.coreBackendUrl + '/trash/getDeletedItems'
    );
  }

  
  getuserCampaignList(): Observable<any> {
    let userData = JSON.parse(localStorage.getItem('usrCompObj') || '');
    console.log(userData);
    let  params =  new HttpParams()
      .set('userId', userData.userId)
      .set('companyId', userData.companyId);

      
    
    

    return this.httpClient.get(
      environment.coreBackendUrl + '/campaign/getUserCampaign?' + params
    );
  }
  getPaginatedmyCampaignList(pageNo: number): Observable<any> {
    
    let userData = JSON.parse(localStorage.getItem('usrCompObj') || '');
    let params = new HttpParams()
      .set('userId', userData.userId)
      .set('companyId', userData.companyId);

    return this.httpClient.get(
      environment.coreBackendUrl + '/campaign/getUserCampaignWithPagination?page=' + pageNo
    );
  }

  updateCampaign(payload:any): Observable<any> {
    return this.httpClient.post(
      environment.coreBackendUrl + '/campaign/updateCampaign',
      payload
    );
  }


  createCampaign(data:any, type : number): Observable<any> {
    let userData = JSON.parse(localStorage.getItem('usrCompObj') || '');
    let params = new HttpParams()
      .set('type', type)

    const payload = {
      campaignName: data.campaign_name,
      emoji: data.campaign_icon_unicode,
      companyId: userData.companyid,
      userId: userData.userid,
      color: data.color
    };

    return this.httpClient.post(
      environment.coreBackendUrl + '/campaign/addCampaign?' + params,
      payload
    );
  }

  getWorkBasePaginated(pageNumber: Number): Observable<any>{
    return this.httpClient.get(
      environment.coreBackendUrl+'/workBase/getAllWithPaging?page='+pageNumber
    )
  }
 
  addToFav(campaignId: string): Observable<any> {
    let params = new HttpParams()
      .set('campaignId', campaignId)

    return this.httpClient.post(
      environment.coreBackendUrl + '/favourite/addToFav?' + params, {}
    );
  }

  addToArchive(campaignId: string) {

    let addArch = new HttpParams()
      .set('campaignId', campaignId)

    return this.httpClient.get(
      `${environment.coreBackendUrl}/archive/add?${addArch}`);
  }

  addToTrash(campaignId: string){

    return this.httpClient.get(
      ` ${environment.coreBackendUrl}/trash/add?campaignId=`+campaignId
    );
  }


  deleteCampaign(campaignId: string): Observable<any> {
    let params = new HttpParams().set('campaignId', campaignId);

    return this.httpClient.post(
      environment.coreBackendUrl + '/campaign/deleteCampaign?' + params,
      {}
    );
  }


  getCampaignDetail(campaignId:string): Observable<any> {  
    let params = new HttpParams().set(
      'campaignId',campaignId
      
    );
    return this.httpClient.get(
      environment.coreBackendUrl + '/campaign/getCampaignById?' + params
    );
  }

  getCampaignGraph(data: any, endpoint: string,campaignId:any): Observable<any> {
    const payload = {
      campaignId: campaignId,
      fromDate: data.start,
      toDate: data.end,
    };

    

    return this.httpClient.post(
      environment.coreBackendUrl + '/report/' + endpoint,
      payload
    );
  }

  getCombineReportForCampaign(data: any,campaignId:any): Observable<any> {
    const payload = {
      campaignId: campaignId,
      fromDate: data.start,
      toDate: data.end,
    };
    return this.httpClient.post(
      environment.coreBackendUrl + '/report/getCombineReportForCampaign',
      payload
    );
  }

  getInterationData(campaignId:any): Observable<any> {
    let userData = JSON.parse(localStorage.getItem('usrCompObj') || '');
    let params = new HttpParams()
      .set('userId', userData.userId)
      .set('campaignId',campaignId );

    return this.httpClient.get(
      environment.coreBackendUrl + '/integration/isUserMailIntegrated?' + params
    );
  }

  RetriveOathUrl(name: any, email: any) {
    return this.httpClient.get(
      environment.coreBackendUrl + `/emailEngine/getOAuthUrl?name=${name}&email=${encodeURIComponent(email)}`,
    );
  }

  getActivty(campaignId: any, page: number) {
    
    let params = new HttpParams()
      .set('campaignId', campaignId)
      .set('page', page)

    return this.httpClient.get(
      environment.coreBackendUrl + '/activity/getByCampaignId?'+ params
    );
  }

  addNotificationSettings(data: any): Observable<any> {
    return this.httpClient.post(
      environment.coreBackendUrl + '/notification/addSettings',
      {
        updates: data.updates.toString(),
        dailyReports: data.dailyReports.toString(),
      }
    );
  }


  updateNotificationSettings(
    data: any,
    notificationId: string
  ): Observable<any> {
    return this.httpClient.post(
      environment.coreBackendUrl + '/notification/updateSettings',
      {
        notificationId,
        updates: data.updates,
        dailyReports: data.dailyReports,
      }
    );
  }

  getReportSetting(endpoint: string,campaignId:any): Observable<any> {
    let params = new HttpParams().set(
      'campaignId',
      campaignId
    );

    return this.httpClient.get(
      `${environment.coreBackendUrl}/report/${endpoint}?${params}`
    );
  }

  updateCampaignReport(payload:any): Observable<any> {
    return this.httpClient
      .post(
        `${environment.coreBackendUrl}/report/updateCampaignReportSetting`,
        payload
      )
     
  }

  getAllReportSetting(campaignId:any): Observable<any> {
    const weekly = this.getReportSetting('getCampaignWeeklyReportSetting',campaignId);
    const daily = this.getReportSetting('getCampaignAllReportSetting',campaignId);
    return forkJoin({
      weekly: weekly,
      daily: daily,
    });
  }
  createReport(payload: any, endpoint: string): Observable<any> {
    return this.httpClient.post(
      `${environment.coreBackendUrl}/report/${endpoint}`,
      payload
    );
  }
  addCampaignData(payload:any){
    return this.httpClient.post(
      environment.coreBackendUrl + '/settings/add',
      payload
    );
      
  }
  retrivesettingsData(campId:any){
    let params = new HttpParams().set(
      'campaignId',
      campId
    );

    return this.httpClient.get(
      environment.coreBackendUrl + '/settings/retrieve?' + params
    );

    


  }

  updateCampaignStatus(data: any): Observable<any> {
    let userData = JSON.parse(localStorage.getItem('usrCompObj') || '');

    let payload = {
      campaignId: data.campaignId,
      dailyIncFactor: data.dailyIncFactor,
      maxMailToBeSend: data.maxMailToBeSend,
      companyId: userData.companyId,
      campaignStatus: data.campaignStatus,
      userId: userData.userId,
      promptSubTypeId: data.subTypeId
      // promptSubTypeId: data.promptSubTypeId
    };

    return this.httpClient
      .post(
        environment.coreBackendUrl + '/campaign/updateCampaignStatus',
        payload
      )
      
  }

  updateLabel(label: any,campaignId:any): Observable<any> {
    let userData = JSON.parse(localStorage.getItem('usrCompObj') || '');
    let params = new HttpParams()
      .set('label', label)
      .set('campaignId', campaignId);

    return this.httpClient.get(
      environment.coreBackendUrl + '/integration/changeLabel?' + params
    );
  }

  updateSignature(signature: any,campaignId:any): Observable<any> {
    let userData = JSON.parse(localStorage.getItem('usrCompObj') || '');
    let params = new HttpParams()
      .set('signature', signature)
      .set('campaignId', campaignId);

    return this.httpClient.get(
      environment.coreBackendUrl + '/integration/changeSignature?' + params
    );
  }


  removeUserSetting(reportSettingId: string): Observable<any> {
    let params = new HttpParams().set('reportSettingId', reportSettingId);
    return this.httpClient.post(
      environment.coreBackendUrl + '/report/remove?' + params,
      {}
    );
  }

  getNotificationSettings(): Observable<any> {
    return this.httpClient.get(
      environment.coreBackendUrl + '/notification/getUserSettings'
    );
  }

  removeEmailIntegration(campaignId: string): Observable<any> {
    let params = new HttpParams()
      // .set('userId', userData.userid)
      // .set('companyId', userData.companyid)
      .set('campaignId', campaignId);

    return this.httpClient.get(
      environment.coreBackendUrl + '/integration/removeIntegration?' + params   
    );
  }

  getPlanDailyAndMaximumSendingLimit():Observable<any>{
    return this.httpClient.get(environment.coreBackendUrl + '/plan/sendingLimit');
  }

  getAllCampaignDetail(campaignId:any): Observable<any> {
    const detailData = this.getCampaignDetail(campaignId);
    const label = this.getEmailLabel(campaignId);
    const signature = this.getEmailSignature(campaignId);
    return forkJoin({
      detail: detailData,
      label: label,
      signature: signature,
    });
  }

  getEmailLabel(campaignId:any): Observable<any> {
    let params = new HttpParams().set(
      'campaignId',
      campaignId
    );

    return this.httpClient.get(
      environment.coreBackendUrl + '/integration/getLabel?' + params
    );
  }

  getEmailSignature(campaignId:any): Observable<any> {
    let params = new HttpParams().set(
      'campaignId',
      campaignId
    );

    return this.httpClient.get(
      environment.coreBackendUrl + '/integration/getSignature?' + params
    );
  }


  




 
}
