import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, filter } from 'rxjs/operators';
import { JobService } from 'src/app/service/job-service.service';

@Component({
  selector: 'app-search-scraper',
  templateUrl: './search-scraper.component.html',
  styleUrls: ['./search-scraper.component.scss']
})
export class SearchScraperComponent implements OnInit {
  searchLength: any;
  selectedDateValue: any;
  searchControl: FormGroup;
  scraperList:any=[];
  searchLoader:any=false
  dateNotFound: any;
  todayDate: any;
  erroMSG: any ='Please enter more than 3 characters for search'

  constructor(
    private router: Router,
    public dialogRef: MatDialogRef<SearchScraperComponent>,
    private fb: FormBuilder,
    private jobservice:JobService
   
  ) {
    this.searchControl = this.fb.group({
      scrapersearchName: [null]
    });
  }

  ngOnInit(): void {
    this.searchControl.get('scrapersearchName')?.valueChanges.pipe(
      debounceTime(300), // Add a delay to prevent rapid API calls
      distinctUntilChanged(), // Ensure the value has changed
      filter(value => value && value.length >= 3) // Only proceed if length is 3 or more
    ).subscribe(value => {
      this.callSearchApi(value);
    });
  }

  callSearchApi(searchTerm: string): void {
    this.searchLoader = true
    this.jobservice.searchScraper(searchTerm).subscribe((resp:any) =>{
      this.searchLoader = false
      if(resp.responseCodeJson.code ==200){
        this.scraperList = resp.list
        if(resp.list.length==0){
          this.erroMSG = 'No scraper found'
        }

      } else{
        this.erroMSG = 'No scraper found'
      }
    })

    
  }
  getDateInString(date: any) {

    if(date == null) {
      this.dateNotFound = true;
      return "Not available"
    } else {
      this.todayDate = new Date(date);
      return (this.todayDate.getDate() + ' ' + this.todayDate.toLocaleString('default', { month: 'long' }) + ", " + this.todayDate.getFullYear());
    }
    
  }

  navigatetetoScraper(id:any){
    this.dialogRef.close()
    this.router.navigateByUrl(`scrapper-setup/profilestoscrape/${id}`);

  }
}

