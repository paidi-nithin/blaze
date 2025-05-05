import { createReducer, on } from '@ngrx/store';
import { loadData, loadDataSuccess, loadDataFailure, addToFavorites, addToArchives, deleteCampaign, addToTrash, addNewCampaign, updateCampaign, updateCampaignStatus, removeFromFavorites, removeFromArchives } from '../actions/data.actions';
import { DataState } from '../models/data.model';

export const initialState: any = {
  workCampaignbasedata: [],
  myCampaignbasedata: [],
  myfavoriteCampaignbasedata: [],
  sharedbymeCampaignbasedata: [],
  sharedwithmeCampaignbasedata: [],
  archiveCampaignbasedata: [],
  trashCampaignbasedata: [],
  loading: false,
  error: null,
  lastUpdated: new Date().toISOString()
};

export const dataReducer = createReducer(
  initialState,
  on(loadData, state => ({ ...state, loading: true, error: null })),

  on(loadDataSuccess, (state, { 
    workCampaignbasedata, 
    myCampaignbasedata,
    myfavoriteCampaignbasedata,
    sharedbymeCampaignbasedata,
    sharedwithmeCampaignbasedata,
    archiveCampaignbasedata,
    trashCampaignbasedata
  }) => ({
    ...state,
    workCampaignbasedata,
    myCampaignbasedata,
    myfavoriteCampaignbasedata,
    sharedbymeCampaignbasedata,
    sharedwithmeCampaignbasedata,
    archiveCampaignbasedata,
    trashCampaignbasedata,
    loading: false,
    error: null,
    lastUpdated: new Date().toISOString()
  })),

  on(loadDataFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(addToFavorites, (state, { campaignDetails }) => ({
    ...state,
    myfavoriteCampaignbasedata: [...state.myfavoriteCampaignbasedata, campaignDetails],
    lastUpdated: new Date().toISOString()
  })),

  on(removeFromFavorites, (state, { campaignDetails }) => ({
    ...state,
    myfavoriteCampaignbasedata: state.myfavoriteCampaignbasedata.filter((item:any) => item.campaignId !== campaignDetails.campaignId),
    lastUpdated: new Date().toISOString()
  })),

  on(addToArchives, (state, { campaignDetails }) => ({
    ...state,
    archiveCampaignbasedata: [...state.archiveCampaignbasedata, campaignDetails],
    lastUpdated: new Date().toISOString()
  }))   ,

  on(removeFromArchives, (state, { campaignDetails }) => ({
    ...state,
    archiveCampaignbasedata: state.archiveCampaignbasedata.filter((item:any) => item.campaignId !== campaignDetails.campaignId),
    lastUpdated: new Date().toISOString()
  })),

  on(addToTrash, (state, { campaignDetails }) => ({
    ...state,
    trashCampaignbasedata: [...state.trashCampaignbasedata, campaignDetails],
    lastUpdated: new Date().toISOString()
  })) ,

  on(deleteCampaign, (state, { source, campaignDetails }) => {
    // Create a mapping between source path and state property
    const sourceToStateMap: Record<string, keyof DataState> = {
      'work-campaign-base': 'workCampaignbasedata',
      'my-fav': 'myfavoriteCampaignbasedata',
      'shared-with-me': 'sharedwithmeCampaignbasedata',
      'shared-by-me': 'sharedbymeCampaignbasedata',
      'my-campaign-base': 'myCampaignbasedata',
      'archive': 'archiveCampaignbasedata',
      'trash': 'trashCampaignbasedata'
    };
    
    // Get the corresponding state property for the source
    const stateProperty = sourceToStateMap[source];
    const iterationlist:any[] = state[stateProperty];
    console.log('State Property:', state[stateProperty]);
    console.log('Source:', source);
    console.log('Campaign Details:', campaignDetails);
    
    if (stateProperty !== undefined) {
      // Create a new state object with the filtered array
      console.log('Iteration List:', iterationlist);
      return {
        ...state,
        [sourceToStateMap[source]]: state[stateProperty].filter((item:any) => item.campaignId !== campaignDetails.campaignId),
        lastUpdated: new Date().toISOString()
      };
    }
    
    // If source doesn't match any state property, return state unchanged
    return state;
  }) , 

  on(addNewCampaign, (state, { source, campaignDetails }) => {
    // Create a mapping between source names and state properties
    const sourceToStateMap: Record<string, keyof DataState> = {
      'workCampaignbasedata': 'workCampaignbasedata',
      'myCampaignbasedata': 'myCampaignbasedata',
     
    };
  
    // Get the corresponding state property for the source
    const stateProperty = sourceToStateMap[source];
    console.log("campaigndetaisl",campaignDetails)
    if (stateProperty) {
      // Create a new state object with the updated array
      return {
        ...state,
        [stateProperty]: Array.isArray(state[stateProperty]) ? 
          [campaignDetails,...state[stateProperty]] : 
          [campaignDetails],
        lastUpdated: new Date().toISOString()
      };
    }
  
    // If source doesn't match any state property, return state unchanged
    return state;
  }),

  on(updateCampaign, (state, { source, campaignDetails }) => {
    // Create a mapping between source names and state properties
    const sourceToStateMap: Record<string, keyof DataState> = {
      'work-campaign-base': 'workCampaignbasedata',
      'my-fav': 'myfavoriteCampaignbasedata',
      'shared-with-me': 'sharedwithmeCampaignbasedata',
      'shared-by-me': 'sharedbymeCampaignbasedata',
      'my-campaign-base': 'myCampaignbasedata',
      'archive': 'archiveCampaignbasedata',
      'trash': 'trashCampaignbasedata'
    };
    
    // Get the corresponding state property for the source
    const stateProperty = sourceToStateMap[source];
    console.log("campaigndetails", campaignDetails);
    
    if (stateProperty && state[stateProperty]) {
      // Create a new state object with the updated array
      return {
        ...state,
        [stateProperty]: state[stateProperty].map((item: any) => {
          if (item.campaignId === campaignDetails.campaignId) {
            // Create a completely new object with all properties
            return {
              ...item,
              campaignName: campaignDetails.campaignName
            };
          }
          return item;
        }),
        lastUpdated: new Date().toISOString()
      };
    }
    
    // If source doesn't match any state property, return state unchanged
    return state;
  }),

  on(updateCampaignStatus, (state, { source, campaignDetails }) => {
    // Create a mapping between source names and state properties
    const sourceToStateMap: Record<string, keyof DataState> = {
      'work-campaign-base': 'workCampaignbasedata',
      'my-fav': 'myfavoriteCampaignbasedata',
      'shared-with-me': 'sharedwithmeCampaignbasedata',
      'shared-by-me': 'sharedbymeCampaignbasedata',
      'my-campaign-base': 'myCampaignbasedata',
      'archive': 'archiveCampaignbasedata',
      'trash': 'trashCampaignbasedata'
    };
    
    // Get the corresponding state property for the source
    const stateProperty = sourceToStateMap[source];
    
    if (stateProperty && state[stateProperty]) {
      // Create a new state object with the updated array
      return {
        ...state,
        [stateProperty]: state[stateProperty].map((item: any) => {
          if (item.campaignId == campaignDetails.campaignId) {
            // Create a completely new object with all properties
            console.log("item",item)
            console.log("campaignDetails",campaignDetails)
            console.log("stateProperty",stateProperty)

            return {
              ...item,
              status: campaignDetails.status
            };
          }
          return item;
        }),
        lastUpdated: new Date().toISOString()
      };
    }
    
    // Return unchanged state if source or state property not found
    return state;
  })
)
