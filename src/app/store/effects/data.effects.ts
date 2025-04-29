import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { switchMap, forkJoin, map, catchError, of } from "rxjs";
import { loadData, loadDataSuccess, loadDataFailure } from "../actions/data.actions";
import { CampaignService } from "src/app/service/campaign-service";

@Injectable()
export class DataEffects {
  constructor(
    private actions$: Actions,
    private campaignService: CampaignService
  ) { }
  
  loadData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadData),
      switchMap(() => forkJoin([
        this.campaignService.getWorkCampaignBase(),
        this.campaignService.getuserCampaignList(),
        this.campaignService.getFavCampaign(),
        this.campaignService.getSharedByMe(),
        this.campaignService.getSharedWithMe(),
        this.campaignService.getArchivedCampaign(),
        this.campaignService.gettrashCampaign()
      ]).pipe(
        map(([workData, myData, favData, sharedByMeData, sharedWithMeData, archiveData, trashData]) => {
          return loadDataSuccess({
            workCampaignbasedata: workData.list,
            myCampaignbasedata: myData.list,
            myfavoriteCampaignbasedata: favData.list,
            sharedbymeCampaignbasedata: sharedByMeData.list,
            sharedwithmeCampaignbasedata: sharedWithMeData.list,
            archiveCampaignbasedata: archiveData.list,
            trashCampaignbasedata: trashData.list,
           
          });
        }),
        catchError(error => of(loadDataFailure({ error: error.message })))
      ))
    )
  );
}
