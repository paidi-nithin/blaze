export interface DataState {
  workCampaignbasedata: any[];
  myCampaignbasedata: any[];
  myfavoriteCampaignbasedata: any[];
  sharedbymeCampaignbasedata: any[];
  sharedwithmeCampaignbasedata: any[];
  archiveCampaignbasedata: any[];
  trashCampaignbasedata: any[];
  loading: boolean;
  error: string | null;
  lastUpdated: string;
}
