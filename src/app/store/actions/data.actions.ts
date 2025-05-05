import { createAction, props } from "@ngrx/store";

/**
 * Action to load campaign base data for various campaign types
 * Triggers data retrieval for work, my, favorite, shared by me, and shared with me campaigns
 */
export const loadData = createAction('[Data] Load');

export const loadDataSuccess = createAction(
  '[Data] Load Success',
  props<{ 
    workCampaignbasedata: any[], 
    myCampaignbasedata: any[],
    myfavoriteCampaignbasedata: any[],
    sharedbymeCampaignbasedata: any[],
    sharedwithmeCampaignbasedata: any[],
    archiveCampaignbasedata: any[],
    trashCampaignbasedata: any[]
  }>()
);

export const loadDataFailure = createAction(
  '[Data] Load Failure',
  props<{ error: string }>()
);

export const addToFavorites = createAction(
  '[Data] Add To Favorites',
  props<{ campaignDetails: any }>()
);

export const removeFromFavorites = createAction(
  '[Data] remove From Favorites',
  props<{ campaignDetails: any }>()
);

export const addToArchives = createAction(
  '[Data] Add To Favorites',
  props<{ campaignDetails: any }>()
);

export const removeFromArchives = createAction(
  '[Data] remove From Favorites',
  props<{ campaignDetails: any }>()
);


export const addToTrash = createAction(
  '[Data] Add To Favorites',
  props<{ campaignDetails: any }>()
);

export const deleteCampaign = createAction(
  '[Data] Delete Campaign',
  props<{ source: string; campaignDetails: any }>()
);

export const addNewCampaign = createAction(
  '[Data] Add New Campaign',
  props<{source: string; campaignDetails: any }>()
);

export const updateCampaign = createAction(
  '[Data] Update Campaign',
  props<{ source: string; campaignDetails: any }>()
);

export const updateCampaignStatus = createAction(
  '[Data] Update Campaign Status',
  props<{ source: string; campaignDetails: any }>()
);




// export const updateItem = createAction(
//   '[Data] Update Item',
//   props<{ id: string; changes: any; itemType: string }>()
// );

// export const deleteItem = createAction(
//   '[Data] Delete Item',
//   props<{ id: string; itemType: string }>()
// );
