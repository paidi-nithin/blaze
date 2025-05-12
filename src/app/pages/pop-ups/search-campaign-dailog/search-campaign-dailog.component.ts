import { Component, OnInit, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { SearchCampaignService } from 'src/app/service/search-campaign.service';
import { debounceTime, distinctUntilChanged, tap } from 'rxjs/operators';
import { Subscription, merge } from 'rxjs';

@Component({
  selector: 'app-search-campaign-dailog',
  templateUrl: './search-campaign-dailog.component.html',
  styleUrls: ['./search-campaign-dailog.component.scss']
})
export class SearchCampaignDailogComponent implements OnInit, OnDestroy {
  @ViewChild('listnameInput') listnameInput: ElementRef | undefined;

  // Form controls for filters
  searchCamp = new FormControl();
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
  disabledButton: boolean = true;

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

  // Subscription for cleanup
  private subscription: Subscription = new Subscription();

  constructor(
    public dialogRef: MatDialogRef<SearchCampaignDailogComponent>,
    private searchService: SearchCampaignService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // Initialize data for dropdowns
    this.loadFilterData();
    this.updateControlsState();
    this.teamspaceControl.setValue(0, { emitEvent: false });
    
    // Add selectionChange event handlers
    this.createdByControl.valueChanges.subscribe(value => {
      if (value !== null) {
        const index = this.creatorsList.findIndex(creator => creator.id === value);
        if (index !== -1) {
          this.selectCreatedBy(index);
        }
      }
    });
    
    this.senderControl.valueChanges.subscribe(value => {
      if (value !== null) {
        const index = this.sendersList.findIndex(sender => sender.id === value);
        if (index !== -1) {
          this.selectSender(index);
        }
      }
    });
    
    // Create a combined observable for all filter changes
    const searchTrigger$ = merge(
      this.searchCamp.valueChanges.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(value => {
          this.searchInputValue = value || '';
          if (this.searchInputValue.length > 3) {
            this.disabledButton = true;
            this.updateControlsState();
          } else {
            this.disabledButton = false;
          }
          
        })
      ),
      this.createdByControl.valueChanges,
      this.senderControl.valueChanges,
      this.teamspaceControl.valueChanges.pipe(
        tap(value => {
          if (value !== null && value !== undefined) {
            this.teamspaceIndex = value;
            this.selectedTeamspace = this.teamspaceList[value];
            this.updateControlsState();
          }
        })
      ),
      this.dateControl.valueChanges
    ).pipe(
      debounceTime(300)
    );
    
    // Subscribe to the combined observable
    this.subscription.add(
      searchTrigger$.subscribe(() => {
        if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
          this.getSearchResults();
        } else {
          this.searchResults = [];
          this.searchLength = 0;
        }
      })
    );
    
    // Focus on search input when component initializes
    setTimeout(() => {
      if (this.listnameInput) {
        this.listnameInput.nativeElement.focus();
      }
    }, 300);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  // Method to determine if controls should be disabled based on teamspace
  private shouldDisableControls(): boolean {
    return this.teamspaceIndex === 5 || this.teamspaceIndex === 6;
  }

  // Update form controls when teamspace changes
  private updateControlsState(): void {
   
    if (this.shouldDisableControls()) {
      this.createdByControl.disable({ emitEvent: false });
      this.senderControl.disable({ emitEvent: false });
      this.dateControl.disable({ emitEvent: false });
    } else if (this.disabledButton) {
      this.createdByControl.disable({ emitEvent: false });
      this.senderControl.disable({ emitEvent: false });
      this.dateControl.disable({ emitEvent: false });
    } else {
      this.createdByControl.enable({ emitEvent: false });
      this.senderControl.enable({ emitEvent: false });
      this.dateControl.enable({ emitEvent: false });
    }
  }

  hasActiveFilters(): boolean {
    return !!(this.selectedCreatedBy || this.selectedSender || 
              this.selectedTeamspace || this.startDate || this.endDate);
  }

  loadFilterData() {
    // Load teamspace list
    this.subscription.add(
      this.searchService.getTeamSpaceList().subscribe((resp: any) => {
        if (resp && resp.list) {
          this.teamspaceList = resp.list;
        }
      }, error => {
        console.error('Error loading teamspace list:', error);
      })
    );
    
    // Load creators list
    this.subscription.add(
      this.searchService.getCreatedByList().subscribe((resp: any) => {
        if (resp && resp.responseCodeJson && resp.responseCodeJson.code === 200) {
          this.creatorsList = resp.list;
        }
      }, error => {
        console.error('Error loading creators list:', error);
      })
    );
    
    // Load senders list
    this.subscription.add(
      this.searchService.getSenderList().subscribe((resp: any) => {
        if (resp && resp.responseCodeJson && resp.responseCodeJson.code === 200) {
          this.sendersList = resp.list;
        }
      }, error => {
        console.error('Error loading senders list:', error);
      })
    );
  }

  selectCreatedBy(index: number) {
    const creator = this.creatorsList[index];
    if (creator) {
      this.selectedCreatedBy = creator.userId;
      this.selectedCreatedByValue = `${creator.firstname} ${creator.lastname}`;
      // Explicitly trigger the search after setting the value
      this.getSearchResults();
    }
  }

  selectSender(index: number) {
    const sender = this.sendersList[index];
    if (sender && sender.useremailid) {
      this.selectedSender = sender.useremailid;
      // Explicitly trigger the search after setting the value
      this.getSearchResults();
    }
  }

  selectTeamspace(index: number) {
    if (this.teamspaceList && this.teamspaceList.length > index) {
      this.teamspaceIndex = index;
      this.selectedTeamspace = this.teamspaceList[index];
      // The search will be triggered by the valueChanges subscription
    }
  }

  clearCreatedByValue(event?: Event) {
    if (event) event.stopPropagation();
    this.selectedCreatedBy = '';
    this.selectedCreatedByValue = '';
    this.createdByControl.setValue(null);
  }

  clearSenderValue(event?: Event) {
    if (event) event.stopPropagation();
    this.selectedSender = '';
    this.senderControl.setValue(null);
  }

  clearDateValue(event?: Event) {
    if (event) event.stopPropagation();
    this.selectedDateValue = '';
    this.startDate = '';
    this.endDate = '';
    this.dateControl.setValue(null);
  }
  
  receivedDate(event: any) {
    if (!event || event.start == null || event.end == null) {
      this.startDate = '';
      this.endDate = '';
      this.selectedDateValue = '';
      this.dateControl.setValue(null, { emitEvent: false });
      
      if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
        this.getSearchResults();
      }
    } else {
      const startDate = new Date(event.start);
      const endDate = new Date(event.end);

      const formattedStartDate = startDate.toLocaleDateString();
      const formattedEndDate = endDate.toLocaleDateString();

      this.selectedDateValue = `${formattedStartDate} - ${formattedEndDate}`;
      this.startDate = startDate.toISOString().slice(0, 10) + ' 00:00:00';
      this.endDate = endDate.toISOString().slice(0, 10) + ' 23:59:59';
      
      this.dateControl.setValue(this.selectedDateValue, { emitEvent: false });
      
      if (this.searchInputValue.length > 3 || this.hasActiveFilters()) {
        this.getSearchResults();
      }
    }
  }
  
  getSearchResults() {
    // Don't search if no criteria is provided
    if (this.searchInputValue.length <= 3 && !this.hasActiveFilters()) {
      this.searchResults = [];
      this.searchLength = 0;
      return;
    }
    
    // Prevent duplicate API calls if already loading
    if (this.isLoading) {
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
    
    this.subscription.add(
      this.searchService.getCampaignList(searchParams).subscribe(
        (resp: any) => {
          this.isLoading = false;
          if (resp && resp.responseCodeJson && resp.responseCodeJson.code === 200) {
            this.searchResults = resp.list || [];
            this.searchLength = this.searchResults.length;
            this.disabledButton = false;
          this.updateControlsState();
          } else {
            this.searchResults = [];
            this.searchLength = 0;
            this.disabledButton = true;
          this.updateControlsState();

          }
          
        }, 
        error => {
          this.isLoading = false;
          console.error('Error fetching search results:', error);
          this.searchResults = [];
          this.searchLength = 0;
        }
      )
    );
  }
  
  redirectToCampaign(index: number, campaignId: string) {
    const path = [
      'work-campaign-base',
      'my-fav',
      'shared-by-me',
      'shared-with-me',
      'my-campaign-base',
      "archive",
      "trash",
    ];

    const redirectionpath = path[this.teamspaceIndex];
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

  isDisabled() {
    return this.shouldDisableControls() || !this.disabledButton;
  }
}
