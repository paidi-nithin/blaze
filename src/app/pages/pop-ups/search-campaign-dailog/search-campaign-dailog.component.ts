import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { SearchCampaignService } from 'src/app/service/search-campaign.service';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-search-campaign-dailog',
  templateUrl: './search-campaign-dailog.component.html',
  styleUrls: ['./search-campaign-dailog.component.scss']
})
export class SearchCampaignDailogComponent implements OnInit {
  @ViewChild('listnameInput') listnameInput: ElementRef | undefined;

  // Form controls for filters
  searchCamp = new FormControl('');
  createdByControl = new FormControl();
  senderControl = new FormControl();
  teamspaceControl = new FormControl();
  dateControl = new FormControl();

  // Data for dropdowns
  creatorsList: any[] = [];
  sendersList: any[] = [];
  teamspaceList: string[] = [];

  // Search results
  searchResults: any[] = [];
  isLoading = false;
  searchLength: number = 0;
  disabledButton: boolean = false;

  // Selected filter values
  selectedCreatedBy: string = '';
  selectedCreatedByValue: string = '';
  selectedSender: string = '';
  selectedTeamspace: string = '';
  selectedDateValue: string = '';
  teamspaceIndex: number = 0;
  
  // Date range values
  startDate: string = '';
  endDate: string = '';
  
  // Search input value
  searchInputValue: string = '';
  
  // Today's date for formatting
  todayDate = new Date();
  dateNotFound: boolean = false;

  constructor(
    public dialogRef: MatDialogRef<SearchCampaignDailogComponent>,
    private searchService: SearchCampaignService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Initialize data for dropdowns
    this.loadFilterData();
    
    // Subscribe to search input changes with debounce
    this.searchCamp.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe((value) => {
        this.searchInputValue = value || '';
        
        if (this.searchInputValue.length > 3) {
          this.disabledButton = true;
        } else {
          this.disabledButton = false;
        }
        
        this.getSearchResults();
      });
    
    // Subscribe to filter changes
    this.createdByControl.valueChanges.subscribe(() => {
      if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
        this.getSearchResults();
      }
    });
    
    this.senderControl.valueChanges.subscribe(() => {
      if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
        this.getSearchResults();
      }
    });
    
    this.teamspaceControl.valueChanges.subscribe((value) => {
      if (value !== null && value !== undefined) {
        this.teamspaceIndex = value;
        this.selectedTeamspace = this.teamspaceList[value];
        
        if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
          this.getSearchResults();
        }
      }
    });
    
    // Focus on search input when component initializes
    setTimeout(() => {
      if (this.listnameInput) {
        this.listnameInput.nativeElement.focus();
      }
    }, 300);
  }

  hasActiveFilters(): boolean {
    return !!(this.selectedCreatedBy || this.selectedSender || 
              this.selectedTeamspace || this.startDate || this.endDate);
  }

  loadFilterData() {
    // Load teamspace list
    this.searchService.getTeamSpaceList().subscribe((resp: any) => {
      if (resp && resp.list) {
        this.teamspaceList = resp.list;
      }
    }, error => {
      console.error('Error loading teamspace list:', error);
    });
    
    // Load creators list
    this.searchService.getCreatedByList().subscribe((resp: any) => {
      if (resp && resp.responseCodeJson && resp.responseCodeJson.code === 200) {
        this.creatorsList = resp.list;
      }
    }, error => {
      console.error('Error loading creators list:', error);
    });
    
    // Load senders list
    this.searchService.getSenderList().subscribe((resp: any) => {
      if (resp && resp.responseCodeJson && resp.responseCodeJson.code === 200) {
        this.sendersList = resp.list;
      }
    }, error => {
      console.error('Error loading senders list:', error);
    });
  }

  selectCreatedBy(index: number) {
    const creator = this.creatorsList[index];
    if (creator) {
      this.selectedCreatedBy = creator.userId;
      this.selectedCreatedByValue = `${creator.firstname} ${creator.lastname}`;
      
      if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
        this.getSearchResults();
      }
    }
  }

  selectSender(index: number) {
    const sender = this.sendersList[index];
    if (sender && sender.useremailid) {
      this.selectedSender = sender.useremailid;
      
      if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
        this.getSearchResults();
      }
    }
  }

  selectTeamspace(index: number) {
    if (this.teamspaceList && this.teamspaceList.length > index) {
      this.teamspaceIndex = index;
      this.selectedTeamspace = this.teamspaceList[index];
      
      if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
        this.getSearchResults();
      }
    }
  }

  clearCreatedByValue(event?: Event) {
    if (event) event.stopPropagation();
    this.createdByControl.setValue(null);
    this.selectedCreatedBy = '';
    this.selectedCreatedByValue = '';
    
    if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
      this.getSearchResults();
    }
  }

  clearSenderValue(event?: Event) {
    if (event) event.stopPropagation();
    this.senderControl.setValue(null);
    this.selectedSender = '';
    
    if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
      this.getSearchResults();
    }
  }

  clearDateValue(event?: Event) {
    if (event) event.stopPropagation();
    this.dateControl.setValue(null);
    this.selectedDateValue = '';
    this.startDate = '';
    this.endDate = '';
    
    if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
      this.getSearchResults();
    }
  }
  
  receivedDate(event: any) {
    if (!event || event.start == null || event.end == null) {
      this.startDate = '';
      this.endDate = '';
      this.selectedDateValue = '';
      this.dateControl.setValue(null);
    } else {
      const startDate = new Date(event.start);
      const endDate = new Date(event.end);

      const formattedStartDate = startDate.toLocaleDateString();
      const formattedEndDate = endDate.toLocaleDateString();

      this.selectedDateValue = `${formattedStartDate} - ${formattedEndDate}`;
      this.dateControl.setValue(this.selectedDateValue);
      
      this.startDate = startDate.toISOString().slice(0, 10) + ' 00:00:00';
      this.endDate = endDate.toISOString().slice(0, 10) + ' 23:59:59';
    }
    
    if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
      this.getSearchResults();
    }
  }
  
  getSearchResults() {
    // Don't search if no criteria is provided
    if (this.searchInputValue.length <= 3 && !this.hasActiveFilters()) {
      this.searchResults = [];
      this.searchLength = 0;
      return;
    }
    
    this.isLoading = true;
    
    const searchParams = {
      createdBy: this.selectedCreatedBy,
      sender: this.selectedSender,
      campaignName: this.searchInputValue,
      teamSpace: this.teamspaceIndex,
      startDate: this.startDate,
      endDate: this.endDate
    };
    
    this.searchService.getCampaignList(searchParams).subscribe(
      (resp: any) => {
        this.isLoading = false;
        if (resp && resp.responseCodeJson && resp.responseCodeJson.code === 200) {
          this.searchResults = resp.list || [];
          this.searchLength = this.searchResults.length;
        } else {
          this.searchResults = [];
          this.searchLength = 0;
        }
      }, 
      error => {
        this.isLoading = false;
        console.error('Error fetching search results:', error);
        this.searchResults = [];
        this.searchLength = 0;
      }
    );
  }
  
  redirectToCampaign(index: number,campaignId:string) {
  
   const path= [
       'work-campaign-base'
      ,'my-fav',
      'shared-by-me',
      'shared-with-me',
      'my-campaign-base',
       "archive",
        "trash",

      
    ];

    const redirectionpath=path[this.teamspaceIndex];
    this.router.navigate([`${redirectionpath}/campaign-details/${campaignId}`]);
    this.dialogRef.close();

    
  }
  
  getDateInString(date: any): string {
    if (!date) {
      this.dateNotFound = true;
      return 'Not available';
    }
    
    try {
      const dateObj = new Date(date);
      return `${dateObj.getDate()} ${dateObj.toLocaleString('default', { month: 'long' })}, ${dateObj.getFullYear()}`;
    } catch (error) {
      this.dateNotFound = true;
      return 'Not available';
    }
  }

  isDisabled(){
    return true
  }
}
