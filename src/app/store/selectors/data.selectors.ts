import { createFeatureSelector, createSelector } from '@ngrx/store';
import { DataState } from '../models/data.model';

export const selectDataState = createFeatureSelector<DataState>('data');

export const selectWorkCampaigns = createSelector(
  selectDataState,
  (state: DataState) => state.workCampaignbasedata
);

export const selectMyCampaigns = createSelector(
  selectDataState,
  (state: DataState) => state.myCampaignbasedata
);

export const selectFavoriteCampaigns = createSelector(
  selectDataState,
  (state: DataState) => state.myfavoriteCampaignbasedata
);

export const selectSharedByMeCampaigns = createSelector(
  selectDataState,
  (state: DataState) => state.sharedbymeCampaignbasedata
);

export const selectSharedWithMeCampaigns = createSelector(
  selectDataState,
  (state: DataState) => state.sharedwithmeCampaignbasedata
);

export const selectArchiveCampaigns = createSelector(
  selectDataState,
  (state: DataState) => state.archiveCampaignbasedata
);

export const selectTrashCampaigns = createSelector(
  selectDataState,
  (state: DataState) => state.trashCampaignbasedata
);

export const selectLoading = createSelector(
  selectDataState,
  (state: DataState) => state.loading
);

export const selectError = createSelector(
  selectDataState,
  (state: DataState) => state.error
);

export const selectLastUpdated = createSelector(
  selectDataState,
  (state: DataState) => state.lastUpdated
);
